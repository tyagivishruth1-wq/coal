/**
 * SIH26024 — Evidence Service (Cryptographic Photo Proof & Vault)
 * FILE: src/services/evidenceService.js
 * 
 * PURPOSE: Manages digital photo proof uploads, client-side FileReader preview,
 *          file type & size validation, SHA-256 hash generation via Web Crypto API,
 *          duplicate detection, and tamper verification through hash recalculation.
 */

'use strict';

var EvidenceService = (function() {
  
  var evidenceStore = [];
  var ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  var MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
  var VERIFICATION_STATES = ['PENDING', 'VERIFIED', 'FLAGGED', 'REJECTED'];

  /**
   * Compute SHA-256 hash from an ArrayBuffer of file bytes.
   * Uses the Web Crypto API (crypto.subtle.digest).
   * Returns a Promise that resolves to a 64-character lowercase hex string.
   */
  function computeSHA256FromBuffer(arrayBuffer) {
    return crypto.subtle.digest('SHA-256', arrayBuffer).then(function(hashBuffer) {
      var hashArray = new Uint8Array(hashBuffer);
      var hexParts = [];
      for (var i = 0; i < hashArray.length; i++) {
        hexParts.push(hashArray[i].toString(16).padStart(2, '0'));
      }
      return hexParts.join('');
    });
  }

  /**
   * Compute SHA-256 hash from a File object.
   * Reads file bytes via FileReader, then hashes with Web Crypto API.
   * Returns a Promise resolving to a 64-character hex string.
   */
  function computeSHA256FromFile(file) {
    return new Promise(function(resolve, reject) {
      var reader = new FileReader();
      reader.onload = function(e) {
        computeSHA256FromBuffer(e.target.result).then(resolve).catch(reject);
      };
      reader.onerror = function() {
        reject(new Error('Failed to read file for hashing'));
      };
      reader.readAsArrayBuffer(file);
    });
  }

  /**
   * Compute SHA-256 hash from a dataUrl string.
   * Converts base64 portion to ArrayBuffer, then hashes.
   * Returns a Promise resolving to a 64-character hex string.
   */
  function computeSHA256FromDataUrl(dataUrl) {
    return new Promise(function(resolve, reject) {
      try {
        // Extract base64 data after the comma
        var base64 = dataUrl.split(',')[1];
        if (!base64) {
          reject(new Error('Invalid dataUrl format'));
          return;
        }
        var binaryString = atob(base64);
        var bytes = new Uint8Array(binaryString.length);
        for (var i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        computeSHA256FromBuffer(bytes.buffer).then(resolve).catch(reject);
      } catch (err) {
        reject(err);
      }
    });
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 Bytes';
    var k = 1024;
    var sizes = ['Bytes', 'KB', 'MB', 'GB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  /**
   * Check if a hash already exists in the evidence store (duplicate detection).
   * Returns an array of evidence IDs with the same hash.
   */
  function findDuplicatesByHash(hash, excludeId) {
    if (!hash || hash.length < 64) return [];
    return evidenceStore.filter(function(e) {
      return e.hash === hash && e.id !== excludeId;
    }).map(function(e) { return e.id; });
  }

  return {
    // Expose constants for testing
    ALLOWED_TYPES: ALLOWED_TYPES,
    MAX_FILE_SIZE_BYTES: MAX_FILE_SIZE_BYTES,
    VERIFICATION_STATES: VERIFICATION_STATES,

    getAllEvidence: function() {
      return evidenceStore;
    },

    getEvidenceForCase: function(caseId) {
      if (!caseId) return [];
      return evidenceStore.filter(function(e) { 
        return e.caseId === caseId || e.caseId === ('C-' + caseId); 
      });
    },

    getEvidenceForInspection: function(inspectionId) {
      if (!inspectionId) return [];
      return evidenceStore.filter(function(e) {
        return e.inspectionId === inspectionId;
      });
    },

    getEvidenceById: function(evidenceId) {
      return evidenceStore.find(function(e) { return e.id === evidenceId; }) || null;
    },

    /**
     * Compute SHA-256 from a File object.
     * Public API so callers can pre-compute hashes before uploading.
     */
    computeSHA256: function(file) {
      return computeSHA256FromFile(file);
    },

    /**
     * Compute SHA-256 from a dataUrl string.
     */
    computeSHA256FromDataUrl: function(dataUrl) {
      return computeSHA256FromDataUrl(dataUrl);
    },

    /**
     * Compute SHA-256 from an ArrayBuffer.
     */
    computeSHA256FromBuffer: function(buffer) {
      return computeSHA256FromBuffer(buffer);
    },

    validateFile: function(file) {
      if (!file) {
        return { valid: false, error: 'Please select a file to upload.' };
      }
      if (file.size === 0) {
        return { valid: false, error: 'The selected file is empty (0 bytes).' };
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return { 
          valid: false, 
          error: 'Image exceeds the allowed 5 MB size limit (' + formatBytes(file.size) + ').' 
        };
      }
      var mime = (file.type || '').toLowerCase();
      var name = (file.name || '').toLowerCase();
      var hasValidExt = name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.png') || name.endsWith('.webp');
      
      if (mime && ALLOWED_TYPES.indexOf(mime) === -1 && !hasValidExt) {
        return { 
          valid: false, 
          error: 'Unsupported file type. Supported formats: JPG, JPEG, PNG, WEBP.' 
        };
      }

      return { valid: true };
    },

    /**
     * Upload evidence record. The hash MUST be pre-computed from the actual file bytes
     * and passed in data.hash. Do NOT pass a fake or random hash.
     */
    uploadEvidence: function(data) {
      if (!data || !data.caseId) {
        console.error('EvidenceService: caseId is required for evidence upload');
        return { success: false, error: 'Case ID is required to link evidence.' };
      }

      var evidenceId = data.id || ('EV-' + Math.floor(1000 + Math.random() * 9000));

      // Duplicate detection by hash
      var duplicates = [];
      var isDuplicate = false;
      if (data.hash && data.hash.length >= 64) {
        duplicates = findDuplicatesByHash(data.hash, evidenceId);
        isDuplicate = duplicates.length > 0;
      }

      var record = {
        id: evidenceId,
        caseId: data.caseId,
        inspectionId: data.inspectionId || null,
        mineId: data.mineId || 'MINE-JHARIA-01',
        inspectorId: data.inspectorId || null,
        fileName: data.fileName || 'field_inspection_proof.jpg',
        fileType: data.fileType || 'image/jpeg',
        fileSize: data.fileSize || 0,
        fileSizeFormatted: data.fileSize ? formatBytes(data.fileSize) : '0 Bytes',
        uploadedBy: data.uploadedBy || 'Raj Kumar (M-1024)',
        timestamp: data.timestamp || new Date().toISOString(),
        location: data.location || { x: 480, y: 490, zoneId: 'zone-vent', zoneName: 'Sector 4 Ventilation Duct' },
        hashAlgorithm: 'SHA-256',
        hash: data.hash || null,
        dataUrl: data.dataUrl || null,
        isDuplicate: isDuplicate,
        duplicateOf: isDuplicate ? duplicates : [],
        duplicateCheck: isDuplicate 
          ? 'DUPLICATE DETECTED (' + duplicates.length + ' identical hash' + (duplicates.length > 1 ? 'es' : '') + ')' 
          : 'UNIQUE (0 duplicates)',
        verificationStatus: 'PENDING',
        verificationDetails: 'Pending cryptographic verification.',
        verificationChecks: [],
        uploadStatus: data.uploadStatus || 'LOCAL',
        // Store file content availability flag
        hasFileData: !!(data.dataUrl)
      };

      evidenceStore.push(record);

      // Also mark existing duplicates
      if (isDuplicate) {
        duplicates.forEach(function(dupId) {
          var dupEv = evidenceStore.find(function(e) { return e.id === dupId; });
          if (dupEv) {
            if (!dupEv.isDuplicate) {
              dupEv.isDuplicate = true;
              dupEv.duplicateOf = [evidenceId];
            } else if (dupEv.duplicateOf.indexOf(evidenceId) === -1) {
              dupEv.duplicateOf.push(evidenceId);
            }
            dupEv.duplicateCheck = 'DUPLICATE DETECTED (' + dupEv.duplicateOf.length + ' identical hash' + (dupEv.duplicateOf.length > 1 ? 'es' : '') + ')';
          }
        });
      }

      // Associate with case in CaseService if present
      if (window.CaseService) {
        var c = CaseService.getCase(record.caseId);
        if (c && c.evidenceIds.indexOf(record.id) === -1) {
          c.evidenceIds.push(record.id);
        }
      }

      if (window.AuditService && record.caseId) {
        var hashDisplay = record.hash ? record.hash.substring(0, 16) + '...' : 'pending';
        AuditService.log('CASE', record.caseId, 'EVIDENCE_UPLOADED', record.uploadedBy, 
          'Evidence file ' + record.fileName + ' uploaded. SHA-256: ' + hashDisplay + 
          (isDuplicate ? ' [DUPLICATE DETECTED]' : ''));
      }

      return { success: true, evidence: record, isDuplicate: isDuplicate };
    },

    /**
     * Verify evidence integrity by recalculating SHA-256 from stored file data.
     * Returns a Promise resolving to the verification result.
     */
    verifyEvidence: function(evidenceId) {
      var ev = this.getEvidenceById(evidenceId);
      if (!ev) return Promise.resolve(false);

      var checks = [];
      var self = this;

      // Build a promise chain for verification
      var hashCheckPromise;

      if (ev.dataUrl && ev.hash && ev.hash.length >= 64) {
        // We have the file data - recalculate hash
        hashCheckPromise = computeSHA256FromDataUrl(ev.dataUrl).then(function(recalculatedHash) {
          if (recalculatedHash === ev.hash) {
            checks.push({ check: 'SHA-256 Hash', status: 'PASS', detail: 'Hash match confirmed (' + ev.hash.substring(0, 16) + '...)' });
            return true;
          } else {
            checks.push({ check: 'SHA-256 Hash', status: 'FAIL', detail: 'Hash mismatch! Stored: ' + ev.hash.substring(0, 16) + '... Calculated: ' + recalculatedHash.substring(0, 16) + '...' });
            return false;
          }
        }).catch(function() {
          checks.push({ check: 'SHA-256 Hash', status: 'WARN', detail: 'Hash recalculation failed due to data read error.' });
          return false;
        });
      } else if (ev.hash && ev.hash.length >= 64 && !ev.dataUrl) {
        // Hash exists but no file data for recalculation
        hashCheckPromise = Promise.resolve(null); // indeterminate
        checks.push({ check: 'SHA-256 Hash', status: 'WARN', detail: 'Hash could not be revalidated because the original file is unavailable.' });
      } else {
        // No hash at all
        hashCheckPromise = Promise.resolve(false);
        checks.push({ check: 'SHA-256 Hash', status: 'FAIL', detail: 'No SHA-256 hash recorded for this evidence.' });
      }

      return hashCheckPromise.then(function(hashResult) {
        // Timestamp check
        var fileDate = new Date(ev.timestamp);
        if (!isNaN(fileDate.getTime()) && fileDate.getTime() <= (Date.now() + 60000)) {
          checks.push({ check: 'Timestamp', status: 'PASS', detail: 'Timestamp verified (' + ev.timestamp + ')' });
        } else {
          checks.push({ check: 'Timestamp', status: 'FAIL', detail: 'Timestamp is invalid or in the future' });
        }

        // Location check
        if (ev.location && ev.location.zoneId) {
          checks.push({ check: 'Location', status: 'PASS', detail: 'Geotag present (' + (ev.location.zoneName || ev.location.zoneId) + ')' });
        } else {
          checks.push({ check: 'Location', status: 'WARN', detail: 'No geotag information available' });
        }

        // Case match check
        if (ev.caseId) {
          checks.push({ check: 'Case Association', status: 'PASS', detail: 'Linked to case ' + ev.caseId });
        } else {
          checks.push({ check: 'Case Association', status: 'FAIL', detail: 'No case association found' });
        }

        // Duplicate check
        var dupes = findDuplicatesByHash(ev.hash, ev.id);
        if (dupes.length === 0) {
          checks.push({ check: 'Duplicate Check', status: 'PASS', detail: 'Unique evidence (0 duplicates)' });
          ev.isDuplicate = false;
          ev.duplicateOf = [];
          ev.duplicateCheck = 'UNIQUE (0 duplicates)';
        } else {
          checks.push({ check: 'Duplicate Check', status: 'WARN', detail: 'Duplicate evidence detected (' + dupes.length + ' identical hash' + (dupes.length > 1 ? 'es' : '') + ')' });
          ev.isDuplicate = true;
          ev.duplicateOf = dupes;
          ev.duplicateCheck = 'DUPLICATE DETECTED (' + dupes.length + ' identical hash' + (dupes.length > 1 ? 'es' : '') + ')';
        }

        // Determine overall status
        ev.verificationChecks = checks;
        var failCount = checks.filter(function(c) { return c.status === 'FAIL'; }).length;
        var warnCount = checks.filter(function(c) { return c.status === 'WARN'; }).length;

        if (hashResult === true && failCount === 0) {
          ev.verificationStatus = 'VERIFIED';
          ev.verificationDetails = 'All integrity checks passed.';
        } else if (hashResult === false || failCount > 0) {
          ev.verificationStatus = 'FLAGGED';
          ev.verificationDetails = failCount + ' check(s) failed, ' + warnCount + ' warning(s).';
        } else {
          // hashResult is null (indeterminate) - keep PENDING
          ev.verificationStatus = 'PENDING';
          ev.verificationDetails = 'Verification incomplete — original file unavailable for hash recalculation.';
        }

        if (window.AuditService && ev.caseId) {
          AuditService.log('CASE', ev.caseId, 'EVIDENCE_VERIFIED', 'CRYPTO_ENGINE', 
            'Integrity verification: ' + ev.verificationStatus + 
            ' [' + (ev.hash ? ev.hash.substring(0, 16) + '...' : 'no hash') + ']');
        }

        return ev.verificationStatus === 'VERIFIED';
      });
    },

    /**
     * Manually set verification status (for authorized users).
     */
    setVerificationStatus: function(evidenceId, status) {
      var ev = this.getEvidenceById(evidenceId);
      if (!ev) return false;
      if (VERIFICATION_STATES.indexOf(status) === -1) return false;

      ev.verificationStatus = status;

      if (window.AuditService && ev.caseId) {
        AuditService.log('CASE', ev.caseId, 'EVIDENCE_STATUS_CHANGED', 'Current User', 
          'Evidence ' + evidenceId + ' status manually set to ' + status);
      }

      return true;
    },

    /**
     * Seed demo evidence with pre-computed hashes.
     * Note: Demo evidence won't have dataUrl, so hash cannot be revalidated.
     */
    seedDemoEvidence: function() {
      if (evidenceStore.length === 0) {
        this.uploadEvidence({
          id: 'EV-9021',
          caseId: 'C-2048',
          fileName: 'VENT_DUCT_MOTOR_REPAIR.JPG',
          fileType: 'image/jpeg',
          fileSize: 2450000,
          uploadedBy: 'Raj Kumar (M-1024)',
          location: { x: 450, y: 490, zoneId: 'zone-vent', zoneName: 'Sector 4 Ventilation Duct' },
          // Demo hash — cannot be revalidated since no dataUrl
          hash: 'a1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890'
        });

        this.uploadEvidence({
          id: 'EV-9022',
          caseId: 'C-2047',
          fileName: 'PPE_SAFETY_AUDIT_LOG.PNG',
          fileType: 'image/png',
          fileSize: 1840000,
          uploadedBy: 'V. K. Sharma (M-1091)',
          location: { x: 500, y: 340, zoneId: 'zone-panel-b', zoneName: 'Panel B Working Face' },
          hash: 'b2c3d4e5f6789012b2c3d4e5f6789012b2c3d4e5f6789012b2c3d4e5f6789012'
        });

        this.uploadEvidence({
          id: 'EV-9023',
          caseId: 'C-2045',
          fileName: 'CONVEYOR_ALIGNMENT_PROOF.JPG',
          fileType: 'image/jpeg',
          fileSize: 3120000,
          uploadedBy: 'Rajesh Roy (M-1178)',
          location: { x: 180, y: 225, zoneId: 'zone-panel-a', zoneName: 'Panel A Access Road' },
          hash: 'c3d4e5f678901234c3d4e5f678901234c3d4e5f678901234c3d4e5f678901234'
        });
      }
    },

    /** Utility: format bytes for display */
    formatBytes: formatBytes
  };

})();
