/**
 * SIH26024 — Multi-Screen Live Synchronization Service
 * FILE: src/sync/liveSyncService.js
 * 
 * PURPOSE: Enables real-time synchronization between multiple devices & browser windows:
 *          - Safety Officer on mobile submitting field inspections & photo proof.
 *          - General Manager dashboard on desktop updating in real-time without page reload.
 *          Uses WebSocket (FastAPI backend) + HTML5 BroadcastChannel for zero-setup local demo.
 */

'use strict';

var LiveSyncService = (function() {
  
  var WS_URL = 'ws://localhost:8000/ws/live-sync';
  var CHANNEL_NAME = 'coalgov_live_sync_v1';
  var socket = null;
  var broadcastChannel = null;
  var isConnected = false;
  var deviceCount = 1;
  var listeners = [];

  function initBroadcastChannel() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
        broadcastChannel.onmessage = function(event) {
          handleIncomingSync(event.data, 'BROADCAST_CHANNEL');
        };
        deviceCount = Math.max(2, deviceCount);
        updateSyncUI();
      } catch (e) {
        console.warn('[LiveSyncService] BroadcastChannel error:', e);
      }
    }
  }

  function initWebSocket() {
    if (typeof window === 'undefined' || !('WebSocket' in window)) return;

    try {
      socket = new WebSocket(WS_URL);

      socket.onopen = function() {
        isConnected = true;
        updateSyncUI();
        console.log('[LiveSyncService] WebSocket sync connected to CoalGov Backend');
      };

      socket.onmessage = function(event) {
        try {
          var payload = JSON.parse(event.data);
          if (payload.type === 'CLIENT_CONNECTED' || payload.type === 'CLIENT_DISCONNECTED') {
            deviceCount = payload.client_count || 1;
            updateSyncUI();
          } else {
            handleIncomingSync(payload, 'WEBSOCKET');
          }
        } catch (err) {
          console.error('[LiveSyncService] WS parse error:', err);
        }
      };

      socket.onclose = function() {
        isConnected = false;
        updateSyncUI();
      };

      socket.onerror = function() {
        isConnected = false;
        updateSyncUI();
      };
    } catch (e) {
      isConnected = false;
      updateSyncUI();
    }
  }

  function handleIncomingSync(payload, source) {
    if (!payload || !payload.eventType) return;

    console.log('[LiveSyncService] Received live sync event:', payload.eventType, payload, 'from', source);

    // Notify registered UI listeners
    listeners.forEach(function(fn) {
      try {
        fn(payload);
      } catch (e) {
        console.error('[LiveSyncService] Error in sync listener:', e);
      }
    });

    // Execute state updates based on event type
    switch (payload.eventType) {
      case 'INSPECTION_SUBMITTED':
        if (window.toast) {
          toast('⚡ LIVE SYNC: Field inspection ' + (payload.inspectionId || '') + ' submitted by Safety Officer!');
        }
        if (window.renderCases) renderCases();
        if (window.renderDashboard) renderDashboard();
        if (window.renderAuditTrail) renderAuditTrail();
        break;

      case 'EVIDENCE_UPLOADED':
        if (window.toast) {
          toast('⚡ LIVE SYNC: Cryptographic photo proof ' + (payload.fileName || '') + ' synced for Case ' + (payload.caseId || ''));
        }
        if (window.renderCases) renderCases();
        if (window.renderEvidenceList) renderEvidenceList();
        break;

      case 'CASE_STATUS_CHANGED':
        if (window.toast) {
          toast('⚡ LIVE SYNC: Case ' + payload.caseId + ' status progressed to ' + payload.status);
        }
        if (window.renderCases) renderCases();
        if (window.renderDashboard) renderDashboard();
        break;

      case 'ANOMALY_TRIGGERED':
        if (window.toast) {
          toast('⚡ LIVE SYNC: Sensor Anomaly broadcast across all active command units!');
        }
        if (window.updateRiskMeters) updateRiskMeters();
        break;
    }
  }

  function updateSyncUI() {
    var badge = document.getElementById('liveSyncBadge');
    var statusText = document.getElementById('liveSyncStatusText');
    if (!badge) return;

    var count = Math.max(1, deviceCount);
    if (isConnected) {
      badge.className = 'live-sync-pill active';
      if (statusText) statusText.textContent = '⚡ LIVE SYNC: Connected (' + count + ' devices)';
    } else if (broadcastChannel) {
      badge.className = 'live-sync-pill local';
      if (statusText) statusText.textContent = '⚡ LIVE SYNC: Active (Multi-Tab / Local)';
    } else {
      badge.className = 'live-sync-pill';
      if (statusText) statusText.textContent = '⚡ LIVE SYNC: Ready';
    }
  }

  // Initialize on load
  if (typeof window !== 'undefined') {
    initBroadcastChannel();
    initWebSocket();
  }

  return {
    init: function() {
      initBroadcastChannel();
      initWebSocket();
    },

    addListener: function(fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },

    /**
     * Broadcast an event to all connected screens and devices.
     */
    broadcast: function(eventType, data) {
      var payload = {
        eventType: eventType,
        timestamp: new Date().toISOString(),
        senderRole: (window.AuthService && AuthService.getCurrentUser()) ? AuthService.getCurrentUser().role : 'officer',
        senderName: (window.AuthService && AuthService.getCurrentUser()) ? AuthService.getCurrentUser().name : 'Raj Kumar',
        data: data || {}
      };

      // Flatten data properties onto payload for top-level access
      if (data && typeof data === 'object') {
        Object.keys(data).forEach(function(k) { payload[k] = data[k]; });
      }

      // 1. Broadcast via WebSocket if online
      if (socket && socket.readyState === WebSocket.OPEN) {
        try {
          socket.send(JSON.stringify(payload));
        } catch (e) {
          console.warn('[LiveSyncService] WS send failed:', e);
        }
      }

      // 2. Broadcast via BroadcastChannel (for same-browser multi-window/mobile simulator)
      if (broadcastChannel) {
        try {
          broadcastChannel.postMessage(payload);
        } catch (e) {
          console.warn('[LiveSyncService] BC post failed:', e);
        }
      }

      console.log('[LiveSyncService] Broadcast dispatched:', eventType, payload);
    },

    getDeviceCount: function() {
      return deviceCount;
    },

    isConnected: function() {
      return isConnected || !!broadcastChannel;
    }
  };

})();
