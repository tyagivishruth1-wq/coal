/**
 * SIH26024 — Inspection Service (Offline-First Dossier & Photo Queue)
 * FILE: src/services/inspectionService.js
 * 
 * PURPOSE: Handles creation, offline local queuing of field inspections and attached
 *          evidence photos, deterministic SHA-256 preservation, and surface synchronization.
 */

'use strict';

var InspectionService = (function() {
  
  var inspections = []; // Server-side in-memory mock

  return {
    getInspections: function() {
      return inspections;
    },

    getInspectionById: function(insId) {
      if (!insId) return null;
      // Search synced
      var found = inspections.find(function(i) { return i.id === insId; });
      if (found) return found;
      // Search offline queue
      var queue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
      return queue.find(function(i) { return i.id === insId; }) || null;
    },

    getInspectionsForCase: function(caseId) {
      if (!caseId) return [];
      var synced = inspections.filter(function(i) { return i.caseId === caseId; });
      var queue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
      var queued = queue.filter(function(i) { return i.caseId === caseId; });
      return synced.concat(queued);
    },

    saveOffline: function(inspectionData) {
      inspectionData = inspectionData || {};
      
      // Geo-tagging
      var loc = inspectionData.location || {
        x: 480,
        y: 490,
        method: 'SIMULATED',
        zoneId: inspectionData.zoneId || 'zone-vent',
        zoneName: inspectionData.zoneName || 'Sector 4 Ventilation Duct'
      };
      
      var record = {
        id: inspectionData.id || ('INS-' + Math.floor(1000 + Math.random() * 9000)),
        caseId: inspectionData.caseId || 'C-2048',
        mineId: inspectionData.mineId || 'MINE-JHARIA-01',
        inspectorId: inspectionData.inspectorId || 'M-1024',
        inspectorName: inspectionData.inspectorName || 'Raj Kumar (Safety Officer)',
        timestamp: inspectionData.timestamp || new Date().toISOString(),
        location: loc,
        status: 'QUEUED',
        severity: inspectionData.severity || 'MEDIUM',
        findings: inspectionData.findings || {},
        checklist: inspectionData.checklist || [],
        photos: inspectionData.photos || [],
        isSimulated: true
      };

      var queue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
      queue.push(record);
      try {
        localStorage.setItem('mdt_inspection_queue', JSON.stringify(queue));
      } catch (e) {
        console.warn('InspectionService: LocalStorage full, trimming older logs if needed', e);
      }
      
      if (window.AuditService && record.caseId) {
        AuditService.log('CASE', record.caseId, 'INSPECTION_QUEUED', record.inspectorId, 
          'Inspection ' + record.id + ' recorded offline with ' + record.photos.length + ' photo evidence item(s).');
      }
      
      return record.id;
    },

    syncOffline: function() {
      var queue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
      if (queue.length === 0) return 0;
      
      var syncedCount = 0;
      queue.forEach(function(rec) {
         rec.status = 'SYNCED';
         inspections.push(rec);
         syncedCount++;
         
         // If photos are queued within the inspection, upload to EvidenceService
         if (rec.photos && rec.photos.length > 0 && window.EvidenceService) {
           rec.photos.forEach(function(photo) {
             EvidenceService.uploadEvidence({
               id: photo.id,
               caseId: rec.caseId,
               inspectionId: rec.id,
               mineId: rec.mineId,
               inspectorId: rec.inspectorId,
               fileName: photo.fileName,
               fileType: photo.fileType,
               fileSize: photo.fileSize,
               dataUrl: photo.dataUrl,
               hash: photo.hash,
               uploadedBy: photo.uploadedBy || rec.inspectorName,
               timestamp: photo.timestamp || rec.timestamp,
               location: rec.location,
               uploadStatus: 'UPLOADED'
             });
           });
         }

         if (rec.caseId && window.CaseService) {
            CaseService.transitionState(rec.caseId, 'INSPECTION_SUBMITTED', 'Inspection ' + rec.id + ' synced from offline queue.');
         }
         
         if (window.AuditService && rec.caseId) {
           AuditService.log('CASE', rec.caseId, 'INSPECTION_SYNCED', 'SYSTEM', 
             'Offline inspection ' + rec.id + ' successfully synced to surface gateway (' + (rec.photos ? rec.photos.length : 0) + ' photos).');
         }
      });
      
      localStorage.setItem('mdt_inspection_queue', '[]');
      return syncedCount;
    },
    
    getOfflineQueueCount: function() {
      var queue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
      return queue.length;
    },

    getOfflineQueue: function() {
      return JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
    }
  };

})();
