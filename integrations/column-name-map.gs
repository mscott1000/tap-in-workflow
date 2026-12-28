/* Approved readable Sheet headers. Pure name binding: no service calls or writes. */
var TICColumnNames = (function () {
  var names = {
  "ClientIdentities": {
    "ClientID": "ClientID",
    "FirstName": "First Name",
    "LastName": "Last Name",
    "MiddleName": "Middle",
    "DOB": "DOB",
    "Phone": "Phone #",
    "Email": "Email",
    "Address": "Address",
    "ClientStage": "ClientStage",
    "ClientStatus": "Status",
    "CurrentClientRowID": "CurrentClientRowID",
    "TICWeek": "TIC Week",
    "FirstContactDate": "Initial Contact",
    "PrimaryService": "Primary Service",
    "TICStaff": "TIC Staff",
    "PriorTICClient": "Prior Client?",
    "PriorTICClientReason": "Prior TIC Client Reason",
    "Log": "Log",
    "EligibleNotes": "Eligible - Notes",
    "IneligibleNotes": "Ineligible - Notes",
    "DateFormSubmitted": "Date Form Submitted",
    "Race": "Race",
    "Gender": "Gender",
    "Location": "Location",
    "ReferralSource": "Referral Source",
    "ReferToTBP": "Refer to TBP?",
    "ReferToHolland": "Refer to Holland?",
    "ConsentToRequest": "ConsentToRequest",
    "AddressConfirmed": "AddressConfirmed",
    "EligibleCases": "Eligible Cases",
    "IneligibleCases": "Ineligible Cases",
    "City": "City",
    "State": "State",
    "ZipCode": "Zip Code",
    "CourtDateObtained": "Court Date Obtained",
    "PrimaryContactMethod": "Primary Contact Method",
    "ContactHistory": "Contact History",
    "OnlineForm": "Online Form?",
    "PhoneNumber": "Phone Number",
    "MailingAddress": "Mailing Address",
    "EmailAddress": "Email Address",
    "Notes": "Notes",
    "ContactLog": "Legacy Contact Log"
  },
  "Cases": {
    "CaseID": "CaseID",
    "ClientID": "Client Identity",
    "ClientRowID": "ClientRowID",
    "Jurisdiction": "Jurisdiction",
    "CaseNumber": "Case #",
    "CaseKey": "CaseKey",
    "AttorneyStatus": "Attorney Status",
    "Eligible": "Eligible",
    "CasePhase": "Phase",
    "CaseStatus": "Status",
    "ReasonMissingCourtCategory": "ReasonMissingCourtCategory",
    "ReasonMissingCourtText": "ReasonMissingCourtText",
    "NumberOfCounts": "# of Counts",
    "ChargeType": "Charge Type",
    "ChargeClass": "Charge Class",
    "ChargeText": "Charge Text",
    "ChargeCategory": "Charge Category",
    "BondAmount": "Bond Amount",
    "AttorneyName": "Attorney Name",
    "Division": "Division",
    "WarrantIssueDate": "Warrant Issue Date",
    "PriorTICRecall": "Prior TIC Recall?",
    "PAOnCall": "PA On Call",
    "PAConsent": "PA Consent",
    "WarrantRecalled": "Warrant Recalled?",
    "NextCourtDate": "Next Court Date",
    "CaseLink": "Case Link",
    "RequestSentDate": "Request Sent Date",
    "ClientNotifiedDate": "Client Notified Date",
    "NotificationMethod": "Notification Method",
    "NotificationNotes": "NotificationNotes",
    "ContactLog": "Legacy Contact Log",
    "CurrentTask": "Current task",
    "IncludeInClerkPDF": "IncludeInClerkPDF"
  },
  "Interactions": {
    "InteractionID": "InteractionID",
    "ClientID": "ClientID",
    "ClientRowID": "ClientRowID",
    "ContactDate": "ContactDate",
    "ContactMethod": "Method",
    "StaffEmail": "StaffEmail",
    "Notes": "Notes",
    "NextSteps": "NextSteps",
    "StaffName": "Staff member",
    "CommunicationID": "CommunicationID"
  },
  "HistoricalCaseIndex": {
    "HistoricalID": "HistoricalID",
    "CaseKey": "CaseKey",
    "CaseNumber": "CaseNumber",
    "Court": "Court",
    "SourceTab": "SourceTab",
    "SourceRecord": "SourceRecord",
    "SubmissionHistoryStatus": "SubmissionHistoryStatus"
  },
  "ExportSelections": {
    "SelectionID": "SelectionID",
    "StaffEmail": "StaffEmail",
    "CaseID": "CaseID",
    "SelectedAt": "SelectedAt",
    "ExportBatchID": "ExportBatchID"
  },
  "CaseMatchCandidates": {
    "CandidateID": "CandidateID",
    "CaseID": "CaseID",
    "SourceTab": "SourceTab",
    "SourceRow": "SourceRow",
    "MatchReason": "MatchReason",
    "SubmissionStatus": "SubmissionStatus",
    "Decision": "Decision",
    "ReviewedBy": "ReviewedBy",
    "ReviewedAt": "ReviewedAt",
    "SourceFingerprint": "SourceFingerprint"
  },
  "IdentityCandidates": {
    "CandidateID": "CandidateID",
    "ClientRowID": "Client",
    "SourceTab": "Source",
    "SourceRow": "SourceRow",
    "MatchReasons": "Match Info",
    "CandidateClientID": "CandidateClientID",
    "Decision": "Decision",
    "ReviewedBy": "ReviewedBy",
    "ReviewedAt": "ReviewedAt",
    "SourceFingerprint": "SourceFingerprint"
  },
  "Clients": {
    "ClientID": "ClientID",
    "ClientRowID": "ClientRowID",
    "FirstName": "First Name",
    "LastName": "Last Name",
    "MiddleName": "Middle",
    "DOB": "DOB",
    "Phone": "Phone",
    "Email": "Email",
    "Address": "Address",
    "ClientPhase": "ClientPhase",
    "ClientStatus": "Status",
    "CurrentClientRowID": "CurrentClientRowID",
    "TICWeek": "TIC Week",
    "FirstContactDate": "First Contact Date",
    "PrimaryService": "PrimaryService",
    "TICStaff": "TIC Staff",
    "ReasonMissingCourtCategory": "Reason for FTA",
    "ReasonMissingCourtText": "Reason",
    "PriorTICClient": "Previous Client Check",
    "PriorTICClientReason": "Previous Client Info",
    "Staff Notes": "Staff Notes",
    "EligibleNotes": "Eligible Notes",
    "IneligibleNotes": "Ineligible Notes",
    "DateFormSubmitted": "DateFormSubmitted",
    "Race": "Race",
    "Gender": "Gender",
    "Location": "Location",
    "ReferralSource": "ReferralSource",
    "ReferToHolland": "Refer to Holland?",
    "ConsentToRequest": "ConsentToRequest",
    "EligibleCases": "Eligible Cases",
    "IneligibleCases": "Ineligible Cases",
    "CourtDateObtained": "CourtDateObtained",
    "PrimaryContactMethod": "Primary Contact Method",
    "OnlineForm": "Did intake form?",
    "Notes": "Notes from Intake",
    "ContactLog": "Legacy Contact Log",
    "CaseGenerationRequestedAt": "CaseGenerationRequestedAt",
    "Court Contact": "Court Contact"
  },
  "StatusPhaseMap": {
    "CASESTATUS": "CASESTATUS",
    "DISPLAYPHASE": "DISPLAYPHASE"
  },
  "PhaseBoardRows": {
    "BOARDROWID": "BOARDROWID",
    "DISPLAYPHASE": "DISPLAYPHASE",
    "ROWTYPE": "ROWTYPE",
    "CLIENTROWID": "CLIENTROWID",
    "CASEID": "CASEID",
    "SORTORDER": "SORTORDER"
  },
  "Communications": {
    "CommunicationID": "CommunicationID",
    "ContactType": "Contact Type",
    "Phone": "Phone",
    "Date": "Date",
    "Time": "Time",
    "StaffNotes": "Staff Notes",
    "ContactLog": "ContactLog",
    "Status": "Status",
    "FirstName": "First Name",
    "MiddleName": "Middle",
    "LastName": "Last Name",
    "ClientRowID": "ClientRowID",
    "SourceMessageID": "SourceMessageID",
    "SourceTimestamp": "SourceTimestamp",
    "MatchDetails": "MatchDetails",
    "VoicemailTranscript": "Voicemail Text"
  },
  "CommunicationMatches": {
    "MatchID": "MatchID",
    "CommunicationID": "CommunicationID",
    "MatchLabel": "MatchLabel",
    "SourceTab": "SourceTab",
    "SourceRow": "SourceRow",
    "MatchReasons": "MatchReasons",
    "MatchedName": "MatchedName",
    "SourceLink": "SourceLink"
  }
};
  function own(object, key) { return Object.prototype.hasOwnProperty.call(object, key); }
  function headers(table, nativeHeaders) {
    var map = names[table] || {}, reverse = Object.create(null), seen = Object.create(null);
    Object.keys(map).forEach(function (key) {
      var readable = map[key];
      if (own(reverse, readable) && reverse[readable] !== key)
        throw new Error('Duplicate approved column name in ' + table + ': ' + readable);
      if (own(map, readable) && readable !== key)
        throw new Error('Ambiguous approved column alias in ' + table + ': ' + readable);
      reverse[readable] = key;
    });
    return nativeHeaders.map(function (value) {
      var nativeName = String(value), canonical = own(map, nativeName) ? nativeName :
        own(reverse, nativeName) ? reverse[nativeName] : nativeName;
      if (canonical && own(seen, canonical))
        throw new Error('Duplicate or ambiguous ' + table + ' column: ' + canonical);
      if (canonical) seen[canonical] = true;
      return canonical;
    });
  }
  function preferred(table, canonical) {
    var map = names[table] || {};
    return own(map, canonical) ? map[canonical] : canonical;
  }
  return {headers:headers,preferred:preferred};
})();
