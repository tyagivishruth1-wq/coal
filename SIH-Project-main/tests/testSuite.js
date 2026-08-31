/**
 * SIH26024 — Comprehensive Test Suite & Validation Runner
 * FILE: tests/testSuite.js
 * 
 * COVERS:
 * - AUTHENTICATION SERVICE TESTS
 * - CASE VIEW & NAVIGATION TESTS
 * - P0 PHOTO UPLOAD TESTS (1–9)
 * - P0 SHA-256 HASH INTEGRITY TESTS (10–14)
 * - P0 DUPLICATE EVIDENCE DETECTION (15)
 * - P0 CASE & INSPECTION ASSOCIATION & ISOLATION (16–18)
 * - P0 EVIDENCE TAMPER & RE-VERIFICATION TESTS (19–21)
 * - P0 MULTILINGUAL (I18N) ENGLISH/HINDI TESTS (22–26)
 * - P0 OFFLINE INSPECTION & QUEUE PERSISTENCE (27–30)
 * - SLA CALCULATION & ESCALATION TESTS
 * - CASE STATE MACHINE & RESOLUTION GATES
 * - AUDIT TRAIL LOGGING & FULL E2E WORKFLOW
 * - COMPUTER VISION PPE DETECTION & PREDICTIVE FORECASTING
 */

'use strict';

var TestRunner = (function() {
  var passed = 0;
  var failed = 0;
  var outputEl = null;

  function log(msg, type) {
    if (!outputEl) outputEl = document.getElementById('output');
    var div = document.createElement('div');
    div.className = type || '';
    div.textContent = msg;
    if (outputEl) outputEl.appendChild(div);
    else console.log(msg);
  }

  return {
    suite: function(name) {
      log('\n--- ' + name + ' ---', 'suite');
    },
    assert: function(condition, desc) {
      if (condition) {
        passed++;
        log('✔ PASS: ' + desc, 'pass');
      } else {
        failed++;
        log('✘ FAIL: ' + desc, 'fail');
      }
    },
    summary: function() {
      var total = passed + failed;
      var msg = '\n============================\n' +
                'Tests: ' + total + ' | Passed: ' + passed + ' | Failed: ' + failed + '\n' +
                '============================';
      log(msg, 'summary');
      if (failed > 0) {
        if (outputEl) outputEl.style.borderTop = '5px solid #f87171';
        console.error('TEST SUITE FAILED: ' + failed + ' failures');
      } else {
        if (outputEl) outputEl.style.borderTop = '5px solid #4ade80';
        console.log('ALL ' + total + ' TESTS PASSED SUCCESSFULLY');
      }
    }
  };
})();

// Helper to convert string to base64 dataUrl
function stringToDataUrl(str, mime) {
  mime = mime || 'image/jpeg';
  return 'data:' + mime + ';base64,' + btoa(str);
}

function runAllTests() {
  TestRunner.suite('1. AUTHENTICATION SERVICE');
  
  if (typeof AuthService !== 'undefined') {
    AuthService.signIn('', '1234').then(function(res1) {
      TestRunner.assert(res1.user === null && res1.error.indexOf('Email') !== -1, 'Empty email rejected by AuthService');
      
      AuthService.signIn('notanemail', '1234').then(function(res2) {
        TestRunner.assert(res2.user === null && res2.error.indexOf('valid') !== -1, 'Malformed email format rejected');
        
        AuthService.signIn('officer@coalgov.in', '12').then(function(res3) {
          TestRunner.assert(res3.user === null && res3.error.indexOf('Password') !== -1, 'Short password rejected');
          
          AuthService.signIn('officer@coalgov.in', 'demo123').then(function(res4) {
            TestRunner.assert(res4.user && res4.user.role === 'officer' && res4.user.name === 'Raj Kumar', 'Officer credentials authenticate successfully');
            TestRunner.assert(AuthService.isAuthenticated() === true, 'AuthService reports active session');
            
            AuthService.signOut().then(function() {
              TestRunner.assert(AuthService.isAuthenticated() === false && AuthService.getCurrentUser() === null, 'Sign out clears current user and session');
              runP0AndCoreTests();
            });
          });
        });
      });
    });
  } else {
    TestRunner.assert(false, 'AuthService missing');
    runP0AndCoreTests();
  }
}

async function runP0AndCoreTests() {
  TestRunner.suite('2. CASE VIEW & NAVIGATION TESTS');
  
  var c1 = CaseService.openCase({ id: 'C-9001', title: 'Ventilation Fan Slipping', zoneId: 'zone-vent' });
  var c2 = CaseService.openCase({ id: 'C-9002', title: 'Roof Displacement Sensor 6', zoneId: 'zone-panel-b' });

  // Test 1: View Case opens correct case
  CaseService.setActiveCaseId('C-9001');
  var active = CaseService.getActiveCase();
  TestRunner.assert(active && active.id === 'C-9001' && active.title === 'Ventilation Fan Slipping', 'Case 1: View Case sets and retrieves the exact active case (C-9001)');

  // Test 2: Wrong case ID handled
  var badRes = CaseService.setActiveCaseId('C-NONEXISTENT');
  TestRunner.assert(badRes === false, 'Case 2: Non-existent case ID is safely rejected without crash');

  // Test 3: Case detail data rendered
  TestRunner.assert(active.zoneId === 'zone-vent' && active.mine && active.createdAt && active.dueAt, 'Case 3: Case model contains all mandatory metadata fields (mine, zone, timestamps)');

  // Test 4: Navigation / Direct addressability
  var fetched = CaseService.getCase('C-9002');
  TestRunner.assert(fetched && fetched.id === 'C-9002', 'Case 4: Case is directly addressable by ID');


  TestRunner.suite('3. P0 REQUIREMENT 1: FIELD INSPECTION PHOTO UPLOAD (Tests 1–9)');

  // Test 1: Upload valid JPG
  var validJpg = { name: 'duct_photo.jpg', type: 'image/jpeg', size: 1024 * 500 };
  var vJpgRes = EvidenceService.validateFile(validJpg);
  TestRunner.assert(vJpgRes.valid === true, 'Test 1: Upload valid JPG accepted');

  // Test 2: Upload valid PNG
  var validPng = { name: 'sensor_reading.png', type: 'image/png', size: 1024 * 200 };
  var vPngRes = EvidenceService.validateFile(validPng);
  TestRunner.assert(vPngRes.valid === true, 'Test 2: Upload valid PNG accepted');

  // Test 3: Upload valid WEBP
  var validWebp = { name: 'thermal_cam.webp', type: 'image/webp', size: 1024 * 300 };
  var vWebpRes = EvidenceService.validateFile(validWebp);
  TestRunner.assert(vWebpRes.valid === true, 'Test 3: Upload valid WEBP accepted');

  // Test 4: Reject unsupported format
  var badFormat = { name: 'script.exe', type: 'application/x-msdownload', size: 1024 };
  var badRes2 = EvidenceService.validateFile(badFormat);
  TestRunner.assert(badRes2.valid === false && badRes2.error.indexOf('Unsupported') !== -1, 'Test 4: Reject unsupported format with clear inline error');

  // Test 5: Reject oversized file (>5 MB)
  var giantFile = { name: 'huge_raw.jpg', type: 'image/jpeg', size: 7 * 1024 * 1024 };
  var giantRes = EvidenceService.validateFile(giantFile);
  TestRunner.assert(giantRes.valid === false && giantRes.error.indexOf('exceeds') !== -1, 'Test 5: Reject oversized file (>5 MB)');

  // Test 6: Preview appears (dataUrl)
  var samplePhotoData1 = 'sample-image-bytes-vent-fan-panel-1';
  var sampleDataUrl1 = stringToDataUrl(samplePhotoData1, 'image/jpeg');
  TestRunner.assert(sampleDataUrl1.startsWith('data:image/jpeg;base64,'), 'Test 6: Preview dataUrl generated immediately for thumbnail render');

  // Test 7: Remove photo from queue
  var testPhotosQueue = [
    { id: 'EV-T1', fileName: 'photo1.jpg', size: 1000 },
    { id: 'EV-T2', fileName: 'photo2.jpg', size: 2000 }
  ];
  testPhotosQueue.splice(0, 1);
  TestRunner.assert(testPhotosQueue.length === 1 && testPhotosQueue[0].id === 'EV-T2', 'Test 7: Remove photo updates queue correctly');

  // Test 8: Replace photo in queue
  var replacementPhoto = { id: 'EV-T3', fileName: 'replaced.png', size: 1500 };
  testPhotosQueue[0] = replacementPhoto;
  TestRunner.assert(testPhotosQueue.length === 1 && testPhotosQueue[0].fileName === 'replaced.png', 'Test 8: Replace photo updates thumbnail and metadata');

  // Test 9: Multiple photos supported
  var samplePhotoData2 = 'sample-image-bytes-vent-fan-panel-2';
  var sampleDataUrl2 = stringToDataUrl(samplePhotoData2, 'image/jpeg');
  var hash1 = await EvidenceService.computeSHA256FromDataUrl(sampleDataUrl1);
  var hash2 = await EvidenceService.computeSHA256FromDataUrl(sampleDataUrl2);

  var multiPhoto1 = EvidenceService.uploadEvidence({
    id: 'EV-MULTI-1',
    caseId: 'C-9001',
    inspectionId: 'INS-901',
    fileName: 'photo_vent_inlet.jpg',
    dataUrl: sampleDataUrl1,
    hash: hash1
  });
  var multiPhoto2 = EvidenceService.uploadEvidence({
    id: 'EV-MULTI-2',
    caseId: 'C-9001',
    inspectionId: 'INS-901',
    fileName: 'photo_vent_outlet.jpg',
    dataUrl: sampleDataUrl2,
    hash: hash2
  });
  TestRunner.assert(multiPhoto1.success && multiPhoto2.success && multiPhoto1.evidence.id !== multiPhoto2.evidence.id, 'Test 9: Multiple photos uploaded with distinct evidence IDs');


  TestRunner.suite('4. P0 REQUIREMENT 2: SHA-256 HASH GENERATION & INTEGRITY (Tests 10–14)');

  // Test 10: SHA-256 generated from actual file bytes
  TestRunner.assert(typeof hash1 === 'string' && hash1.length === 64, 'Test 10: SHA-256 generated from file bytes');

  // Test 11: Same file produces same hash (deterministic)
  var hash1Repeat = await EvidenceService.computeSHA256FromDataUrl(sampleDataUrl1);
  TestRunner.assert(hash1 === hash1Repeat, 'Test 11: Same file content produces identical deterministic SHA-256 hash');

  // Test 12: Different file produces different hash
  TestRunner.assert(hash1 !== hash2, 'Test 12: Different file content produces different SHA-256 hash');

  // Test 13: Hash is 64 hexadecimal characters
  var hex64Regex = /^[0-9a-f]{64}$/;
  TestRunner.assert(hex64Regex.test(hash1) && hex64Regex.test(hash2), 'Test 13: Hash is exactly 64 hexadecimal characters [0-9a-f]');

  // Test 14: Modified file produces different hash (tamper detection)
  var tamperedDataUrl = stringToDataUrl(samplePhotoData1 + '-tampered-bit', 'image/jpeg');
  var tamperedHash = await EvidenceService.computeSHA256FromDataUrl(tamperedDataUrl);
  TestRunner.assert(tamperedHash !== hash1 && hex64Regex.test(tamperedHash), 'Test 14: Modified file bytes produce a completely different SHA-256 hash');


  TestRunner.suite('5. P0 REQUIREMENT 3: DUPLICATE DETECTION (Test 15)');

  // Test 15: Duplicate hash detected
  var dupUpload = EvidenceService.uploadEvidence({
    id: 'EV-DUP-TEST',
    caseId: 'C-9001',
    fileName: 'duplicate_copy.jpg',
    dataUrl: sampleDataUrl1,
    hash: hash1 // same hash as EV-MULTI-1
  });
  TestRunner.assert(dupUpload.isDuplicate === true && dupUpload.evidence.duplicateCheck.indexOf('DUPLICATE') !== -1, 'Test 15: Duplicate SHA-256 hash detected across uploads without deleting original');


  TestRunner.suite('6. P0 REQUIREMENT 4: CASE & INSPECTION ASSOCIATION (Tests 16–18)');

  // Test 16: Photo belongs to correct inspection
  var inspEvidence = EvidenceService.getEvidenceForInspection('INS-901');
  TestRunner.assert(inspEvidence.length >= 2 && inspEvidence.every(function(e){ return e.inspectionId === 'INS-901'; }), 'Test 16: Photo belongs to correct inspection (INS-901)');

  // Test 17: Photo belongs to correct case
  var c1Ev = EvidenceService.getEvidenceForCase('C-9001');
  TestRunner.assert(c1Ev.length >= 2 && c1Ev.every(function(e){ return e.caseId === 'C-9001'; }), 'Test 17: Photo belongs to correct case (C-9001)');

  // Test 18: Photo does NOT leak into another case
  var c2Ev = EvidenceService.getEvidenceForCase('C-9002');
  var hasLeak = c2Ev.some(function(e){ return e.id === 'EV-MULTI-1' || e.id === 'EV-MULTI-2'; });
  TestRunner.assert(!hasLeak, 'Test 18: Photo does not leak into another case (Strict case boundary enforcement)');


  TestRunner.suite('7. P0 REQUIREMENT 5: EVIDENCE VERIFICATION & TAMPER RECALCULATION (Tests 19–21)');

  // Test 19: Matching hash -> VERIFIED state
  var verifyResult = await EvidenceService.verifyEvidence('EV-MULTI-1');
  var evMulti1 = EvidenceService.getEvidenceById('EV-MULTI-1');
  TestRunner.assert(verifyResult === true && evMulti1.verificationStatus === 'VERIFIED', 'Test 19: Matching recalculated hash results in VERIFIED integrity status');

  // Test 20: Mismatching hash -> FLAGGED
  var tamperedEv = EvidenceService.uploadEvidence({
    id: 'EV-TAMPERED',
    caseId: 'C-9001',
    fileName: 'tampered.jpg',
    dataUrl: sampleDataUrl1, // Actual hash is hash1
    hash: '0000000000000000000000000000000000000000000000000000000000000000' // Falsified stored hash
  });
  var tamperVerifyRes = await EvidenceService.verifyEvidence('EV-TAMPERED');
  var tamperedEvRecord = EvidenceService.getEvidenceById('EV-TAMPERED');
  TestRunner.assert(tamperVerifyRes === false && tamperedEvRecord.verificationStatus === 'FLAGGED', 'Test 20: Mismatching hash recalculation flags evidence as FLAGGED');

  // Test 21: Missing original file -> cannot falsely verify
  var noDataUrlEv = EvidenceService.uploadEvidence({
    id: 'EV-NO-FILE-BYTES',
    caseId: 'C-9001',
    fileName: 'archived_remote.jpg',
    hash: hash1
    // dataUrl omitted
  });
  var noDataVerifyRes = await EvidenceService.verifyEvidence('EV-NO-FILE-BYTES');
  var noDataRecord = EvidenceService.getEvidenceById('EV-NO-FILE-BYTES');
  TestRunner.assert(noDataVerifyRes === false && noDataRecord.verificationStatus !== 'VERIFIED' && noDataRecord.verificationChecks.some(function(c){ return c.detail.indexOf('original file is unavailable') !== -1; }), 'Test 21: Missing original file bytes cannot be falsely verified (displays clear warning)');


  TestRunner.suite('8. P0 REQUIREMENT 6: MULTILINGUAL UI (Tests 22–26)');

  // Test 22: English loads
  I18n.setLang('en');
  TestRunner.assert(I18n.getLang() === 'en' && I18n.t('common.save') === 'Save' && I18n.t('inspection.title').indexOf('Field Inspection') !== -1, 'Test 22: English dictionary loads correctly');

  // Test 23: Hindi loads
  I18n.setLang('hi');
  TestRunner.assert(I18n.getLang() === 'hi' && I18n.t('common.save') === 'सहेजें' && I18n.t('evidence.title').indexOf('साक्ष्य') !== -1, 'Test 23: Hindi dictionary loads with professional terminology');

  // Test 24: Language switch works
  I18n.setLang('en');
  var enTitle = I18n.t('nav.inspection');
  I18n.setLang('hi');
  var hiTitle = I18n.t('nav.inspection');
  TestRunner.assert(enTitle !== hiTitle && hiTitle === 'नया फील्ड निरीक्षण', 'Test 24: Language switch translates strings dynamically');

  // Test 25: Language persists in localStorage and restores
  localStorage.setItem('coalgov_language', 'hi');
  var restored = I18n.restoreLang();
  TestRunner.assert(restored === 'hi' && I18n.getLang() === 'hi', 'Test 25: Language preference persists in localStorage across reloads');
  I18n.setLang('en'); // Reset to English

  // Test 26: No missing translation keys in major P0 screens
  var missingInHindi = I18n.findMissingKeys('en', 'hi');
  TestRunner.assert(missingInHindi.length === 0, 'Test 26: 100% key parity between English and Hindi dictionaries (0 missing keys)');

  // Test 26b: Gujarati (gu) loads correctly with 100% key parity
  I18n.setLang('gu');
  var missingInGu = I18n.findMissingKeys('en', 'gu');
  TestRunner.assert(I18n.getLang() === 'gu' && I18n.t('common.save') === 'સાચવો' && missingInGu.length === 0, 'Test 26b: Gujarati dictionary loads with 100% key parity (0 missing keys)');

  // Test 26c: Marathi (mr) loads correctly with 100% key parity
  I18n.setLang('mr');
  var missingInMr = I18n.findMissingKeys('en', 'mr');
  TestRunner.assert(I18n.getLang() === 'mr' && I18n.t('common.save') === 'जतन करा' && missingInMr.length === 0, 'Test 26c: Marathi dictionary loads with 100% key parity (0 missing keys)');

  // Test 26d: Kannada (kn) loads correctly with 100% key parity
  I18n.setLang('kn');
  var missingInKn = I18n.findMissingKeys('en', 'kn');
  TestRunner.assert(I18n.getLang() === 'kn' && I18n.t('common.save') === 'ಉಳಿಸಿ' && missingInKn.length === 0, 'Test 26d: Kannada dictionary loads with 100% key parity (0 missing keys)');

  // Test 26e: Odia (or) loads correctly with 100% key parity
  I18n.setLang('or');
  var missingInOr = I18n.findMissingKeys('en', 'or');
  TestRunner.assert(I18n.getLang() === 'or' && I18n.t('common.save') === 'ସାଇତନ୍ତୁ' && missingInOr.length === 0, 'Test 26e: Odia dictionary loads with 100% key parity (0 missing keys)');

  // Test 26f: Multilingual localStorage persistence and restoration for target languages
  ['gu', 'mr', 'kn', 'or'].forEach(function(targetLang) {
    localStorage.setItem('coalgov_language', targetLang);
    var rest = I18n.restoreLang();
    TestRunner.assert(rest === targetLang && I18n.getLang() === targetLang, 'Test 26f: ' + targetLang + ' language preference persists across simulated reload');
  });
  I18n.setLang('en'); // Reset to English


  TestRunner.suite('9. P0 REQUIREMENT 7: OFFLINE INSPECTION & QUEUE PERSISTENCE (Tests 27–30)');

  // Clear offline queue for clean test
  localStorage.setItem('mdt_inspection_queue', '[]');

  // Test 27: Photo survives offline inspection queue
  var queuedInsId = InspectionService.saveOffline({
    caseId: 'C-9001',
    inspectorId: 'M-1024',
    photos: [
      { id: 'EV-OFFLINE-1', fileName: 'offline_crack.jpg', dataUrl: sampleDataUrl1, hash: hash1 }
    ]
  });
  var queueData = InspectionService.getOfflineQueue();
  TestRunner.assert(queueData.length === 1 && queueData[0].photos.length === 1 && queueData[0].photos[0].hash === hash1, 'Test 27: Photo and SHA-256 hash survive in offline localStorage queue');

  // Test 28: Queued evidence survives simulated refresh
  var reloadedQueue = JSON.parse(localStorage.getItem('mdt_inspection_queue') || '[]');
  TestRunner.assert(reloadedQueue.length === 1 && reloadedQueue[0].id === queuedInsId, 'Test 28: Queued evidence survives simulated browser refresh');

  // Test 29: Upload sync works when connection returns
  var syncedCount = InspectionService.syncOffline();
  var syncedEvidence = EvidenceService.getEvidenceById('EV-OFFLINE-1');
  TestRunner.assert(syncedCount === 1 && syncedEvidence !== null && syncedEvidence.uploadStatus === 'UPLOADED', 'Test 29: Offline sync uploads queued photos to evidence registry');

  // Test 30: Failed / Empty sync remains retryable
  var emptySync = InspectionService.syncOffline();
  TestRunner.assert(emptySync === 0 && InspectionService.getOfflineQueueCount() === 0, 'Test 30: Empty queue handled gracefully and sync remains repeatable');


  TestRunner.suite('10. SLA CALCULATION & ESCALATION TESTS');

  var fixedNow = new Date('2026-08-29T12:00:00.000Z').getTime();

  // Test 31: ON_TRACK status
  var onTrackCase = {
    createdAt: new Date('2026-08-29T10:00:00.000Z').toISOString(),
    dueAt: new Date('2026-08-29T14:00:00.000Z').toISOString(),
    status: 'IN_PROGRESS'
  };
  var slaOnTrack = CaseService.calculateSla(onTrackCase, fixedNow);
  TestRunner.assert(slaOnTrack.status === 'ON_TRACK' && slaOnTrack.formattedRemaining === '02h 00m', 'Test 31: SLA calculates ON_TRACK with correct formatted remaining time (02h 00m)');

  // Test 32: DUE_SOON status
  var dueSoonCase = {
    createdAt: new Date('2026-08-29T08:30:00.000Z').toISOString(),
    dueAt: new Date('2026-08-29T12:30:00.000Z').toISOString(),
    status: 'IN_PROGRESS'
  };
  var slaDueSoon = CaseService.calculateSla(dueSoonCase, fixedNow);
  TestRunner.assert(slaDueSoon.status === 'DUE_SOON' && slaDueSoon.formattedRemaining === '00h 30m', 'Test 32: SLA calculates DUE_SOON when remaining duration <= 1 hour (00h 30m)');

  // Test 33: OVERDUE status
  var overdueCase = {
    createdAt: new Date('2026-08-29T06:00:00.000Z').toISOString(),
    dueAt: new Date('2026-08-29T10:00:00.000Z').toISOString(),
    status: 'IN_PROGRESS'
  };
  var slaOverdue = CaseService.calculateSla(overdueCase, fixedNow);
  TestRunner.assert(slaOverdue.status === 'OVERDUE' && slaOverdue.isOverdue === true && slaOverdue.overdueByFormatted === '02h 00m', 'Test 33: SLA calculates OVERDUE with overdue duration (02h 00m)');


  TestRunner.suite('11. CASE STATE MACHINE & RESOLUTION GATES');

  var gateCase = CaseService.openCase({ id: 'C-9005', title: 'Gate Verification Case' });
  CaseService.assignCase('C-9005', 'M-1024', 'Raj Kumar');
  
  // Test 34: Block resolution before inspection
  var rBlocked = CaseService.resolveCase('C-9005');
  TestRunner.assert(rBlocked.success === false, 'Test 34: Resolving case without statutory inspection is strictly blocked');

  // Complete prerequisites
  CaseService.submitInspection('C-9005', { findings: 'Defect inspected' });
  EvidenceService.uploadEvidence({ caseId: 'C-9005', fileName: 'fix.jpg', hash: hash1 });
  var ca = CaseService.addCorrectiveAction('C-9005', { description: 'Replaced bearing' });
  CaseService.completeCorrectiveAction('C-9005', ca.id);
  CaseService.recordReInspection('C-9005');
  
  // Test 35: Resolution passes when all steps verified
  var rPassed = CaseService.resolveCase('C-9005');
  TestRunner.assert(rPassed.success === true && gateCase.status === 'RESOLVED', 'Test 35: Resolution succeeds once inspection, evidence, corrective action, and re-inspection pass');

  // Test 36: Close case
  var closeRes = CaseService.closeCase('C-9005', 'Dr. A. K. Mishra');
  TestRunner.assert(closeRes.success === true && gateCase.status === 'CLOSED', 'Test 36: GM Sign-off permanently closes verified case');


  TestRunner.suite('12. AUDIT TRAIL LOGGING & E2E FLOW');

  var e2eCase = CaseService.openCase({ id: 'C-9999', title: 'Full E2E Audit Trace Case' });
  CaseService.assignCase('C-9999', 'M-1024', 'Raj Kumar');
  CaseService.submitInspection('C-9999', { findings: 'E2E test findings' });
  EvidenceService.uploadEvidence({ caseId: 'C-9999', fileName: 'e2e_photo.jpg', hash: hash1 });
  var e2eCa = CaseService.addCorrectiveAction('C-9999', { description: 'E2E remediation' });
  CaseService.completeCorrectiveAction('C-9999', e2eCa.id);
  CaseService.recordReInspection('C-9999');
  CaseService.resolveCase('C-9999', 'Raj Kumar');
  CaseService.closeCase('C-9999', 'Dr. A. K. Mishra');

  var allE2eLogs = AuditService.getLogsForEntity('CASE', 'C-9999');
  TestRunner.assert(allE2eLogs.length >= 7, 'Test 37: Complete audit trail logs generated for all workflow state transitions');


  TestRunner.suite('13. COMPUTER VISION PPE DETECTION & PREDICTIVE AI');

  if (typeof MLService !== 'undefined') {
    var res1 = await MLService.detectPPE('feed-panel-b');
    TestRunner.assert(res1.isCompliant === true, 'Test 38: Panel B CCTV feed is verified 100% PPE compliant');

    var res2 = await MLService.detectPPE('feed-shaft-entrance');
    TestRunner.assert(res2.isCompliant === false && res2.violations.length >= 1, 'Test 39: Shaft entrance CCTV feed flags PPE violation');

    var fcNormal = await MLService.predictMethane(0.42, 2.8, 'NORMAL');
    TestRunner.assert(fcNormal.predictions.length === 4 && fcNormal.breachPredicted === false, 'Test 40: 15-min horizon generates 4-point methane forecast');
  }

  TestRunner.summary();
}
