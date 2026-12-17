/**
 * 2. CENTRALIZED MOCK DATA
 * Structured identically to expected API/WebSocket payloads for seamless swap.
 */

export const DEFAULT_STUDENT_PHOTO =
  'https://lh3.googleusercontent.com/aida/ALJJyrC6nvKiPvBWUnSdC9s42BpBDWvV-J7B9-nhfbVfHPfXrOWnJrpGQTMUUcFVc04-wi79vV9KvNXiUXVCFEQu8EL1J-DrlHyS8iHyk5sCVqFcu4wJV9MKpa7XRj4YSpZqGzrcnWgnAkMHuEVGFGB3pmAm3HJ6eEoM0WI7GNVIQrMmrNrHcwYaI9qAGtP1Dbz3rYjyJYnv4XOIFpnCfAsVCR-sjc85HUue6Hj-P39UH9D6KEf2-wBW';

export const INITIAL_DATA = {
  summary: {
    totalRegistered: 5,
    present: 2,
    exited: 2,
    absent: 1,
    unregisteredInside: 3,
  },
  attendance: [
    {
      id: 'STU024',
      name: 'Sneha R',
      department: 'CSE',
      entryTime: '10:03:12',
      exitTime: '10:04:20',
      duration: '1m 8s',
      status: 'Exited',
      confidence: 96,
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrAARYdqbl85zKSGZvygy0xeR13VixhEscrIFIzYoyAJ4iczTTFME5Mqra_nLCW5TzmjHXWOREAlRoSId38by8trDpeZJ1Ka-ec7KjD4zPFilcPz9vl-Ms4yIrtnwWFCa3S2iQGU1tnDzTAvQ2kN4ot9VVth5F80OOpDHVJgfk-Z_OyvN0xBIR19KJQxaoxO5S_8mOUnDXJNiz8AcvqpYr_nbo1hSG4g8vzDPEFMqMLtsEKbvMXD',
    },
    {
      id: 'STU023',
      name: 'Rahul K',
      department: 'AI & DS',
      entryTime: '10:03:52',
      exitTime: '—',
      duration: '—',
      status: 'Present',
      confidence: 98,
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrAToeBbvnE6Z4HGzRxnc8fFwfjN6Ubtj_MZzZm5LhVzrpvFqL1_x5r3EegsUc38gMAV3VoaeK9w71z36IGBYROM49h7JBkWTPmjBXy24jxpUEE7NlpVeerDKTZ9QEvTff4uUCNhftcPKuRYBwF_U39jmtaWoXz-BGCPXW63BHHXKYnbpPAfEcsvDxwZWc7etLc1DKSiFIt7lR-o2VPZtje3LxEP8woj-bpj0TA1I-zTE8WtR2uC',
    },
    {
      id: 'STU022',
      name: 'Divya S',
      department: 'ECE',
      entryTime: '10:01:30',
      exitTime: '10:03:35',
      duration: '2m 5s',
      status: 'Exited',
      confidence: 95,
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrCfrnZ34obnlgl7s4RcGye2SZnfbt40o8En1REB5YgCvpcydLV495EzQtJXEDSl-jUulybUkpeH_wSpI_Ogeq1jkI02eaNJxqPWBTIn6ub04_z3IZj9RnfTrEVKtkziPR850EAUc_DANmcsJpxp7cPFkXMuQqxBxGcGPGKRd-12BqZhzvjmy9eFgKsSt5iYn_k_h3KgOD-SdCZ0LeS3LBcCr7GPQzdqWWoTkq-yPFPLPEuc8T0',
    },
    {
      id: 'STU021',
      name: 'Arjun M',
      department: 'CSE',
      entryTime: '10:03:20',
      exitTime: '—',
      duration: '—',
      status: 'Present',
      confidence: 97,
      photo: DEFAULT_STUDENT_PHOTO,
    },
    {
      id: 'STU015',
      name: 'Meera N',
      department: 'ECE',
      entryTime: '—',
      exitTime: '—',
      duration: '—',
      status: 'Absent',
      confidence: 0,
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrCfrnZ34obnlgl7s4RcGye2SZnfbt40o8En1REB5YgCvpcydLV495EzQtJXEDSl-jUulybUkpeH_wSpI_Ogeq1jkI02eaNJxqPWBTIn6ub04_z3IZj9RnfTrEVKtkziPR850EAUc_DANmcsJpxp7cPFkXMuQqxBxGcGPGKRd-12BqZhzvjmy9eFgKsSt5iYn_k_h3KgOD-SdCZ0LeS3LBcCr7GPQzdqWWoTkq-yPFPLPEuc8T0',
    },
  ],
  activityFeed: [
    { time: '10:04:20', text: 'Sneha exited (96%)', type: 'exit' },
    { time: '10:04:18', text: 'Unknown person detected at IN camera', type: 'unregistered' },
    { time: '10:03:52', text: 'Rahul entered (98%)', type: 'entry' },
    { time: '10:03:35', text: 'Divya exited (95%)', type: 'exit' },
    { time: '10:03:20', text: 'Arjun entered (97%)', type: 'entry' },
  ],
  unregisteredLog: [
    {
      id: 'UNK-04',
      camera: 'IN',
      time: '10:04:18',
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrB8L-23mW2BTRtvop3MUQj4cY0MQV7R0mLEtJG2QDTAf9Z6AobZmzEc-OswsjYo-qN4tyS8f8vyVMR2-e6RMfrz3IzVn-o1igPdyrf1X41mPdqO-u31uDkazP2c3SZ8WIFAMkV0ulHow8znbQuSOAiJLLeof90itbU1rQyZukeELGLpRNMX7ZWCW6brOBzGYBNVrGYe7eHTEVdky5vErEknY2E8Fi3Egt4LRe4yHRHkh05L67Gog_8',
    },
    {
      id: 'UNK-03',
      camera: 'OUT',
      time: '10:03:40',
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrDbxF13TC-TGl3iYGqv9BwP3pTe7GmU2x0lFTtO5cwbw9YB3Ut0DjjCksFKsy224XQlVBLk51sk-FK4aJwYsyD4lYIBnxBeI5LtlzZ1tIIggJP7WdjBAcoYP9HcMBIg8_pSvs4FecNsDRo3J63bIV3P7bw0RBrs-wwKUoCfILxhrqaHLylNGLWn7rODuA2hcdCNRtflB2vajz6YPCizUjWx70qXBn8aZpVYhYt3zVs2i60NAMjhPNav',
    },
    {
      id: 'UNK-02',
      camera: 'IN',
      time: '10:02:55',
      photo:
        'https://lh3.googleusercontent.com/aida/ALJJyrB8L-23mW2BTRtvop3MUQj4cY0MQV7R0mLEtJG2QDTAf9Z6AobZmzEc-OswsjYo-qN4tyS8f8vyVMR2-e6RMfrz3IzVn-o1igPdyrf1X41mPdqO-u31uDkazP2c3SZ8WIFAMkV0ulHow8znbQuSOAiJLLeof90itbU1rQyZukeELGLpRNMX7ZWCW6brOBzGYBNVrGYe7eHTEVdky5vErEknY2E8Fi3Egt4LRe4yHRHkh05L67Gog_8',
    },
  ],
  alerts: [
    { type: 'error', title: 'Spoof attempt detected (Low confidence)', time: '10:02:59', icon: 'report' },
    { type: 'warning', title: 'Low light warning in OUT camera', time: '09:59:42', icon: 'wb_twilight' },
    { type: 'info', title: 'Camera reconnected (IN)', time: '09:58:30', icon: 'videocam' },
    { type: 'warning', title: 'Low-confidence match (74% — STU019)', time: '09:55:12', icon: 'person_search' },
  ],
  analytics: {
    timeLabels: ['09:00', '09:15', '09:30', '09:45', '10:00'],
    entries: [1, 2, 3, 4, 4],
    exits: [0, 0, 1, 2, 2],
    peakLabels: ['9AM', '10AM', '11AM', '12PM'],
    peakCounts: [3, 4, 2, 2],
  },
  sampleCsvRows: [
    { id: 'STU053', name: 'Ananya P', department: 'CSE' },
    { id: 'STU054', name: 'Vikram S', department: 'AI & DS' },
    { id: 'STU055', name: 'Neha R', department: 'ECE' },
  ],
};

export const SIMULATION_SCENARIOS = [
  {
    type: 'entry',
    id: 'STU031',
    name: 'Rohan P',
    dept: 'CSE',
    conf: 99,
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrAToeBbvnE6Z4HGzRxnc8fFwfjN6Ubtj_MZzZm5LhVzrpvFqL1_x5r3EegsUc38gMAV3VoaeK9w71z36IGBYROM49h7JBkWTPmjBXy24jxpUEE7NlpVeerDKTZ9QEvTff4uUCNhftcPKuRYBwF_U39jmtaWoXz-BGCPXW63BHHXKYnbpPAfEcsvDxwZWc7etLc1DKSiFIt7lR-o2VPZtje3LxEP8woj-bpj0TA1I-zTE8WtR2uC',
  },
  {
    type: 'exit',
    id: 'STU023',
    name: 'Rahul K',
    dept: 'AI & DS',
    conf: 97,
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrAToeBbvnE6Z4HGzRxnc8fFwfjN6Ubtj_MZzZm5LhVzrpvFqL1_x5r3EegsUc38gMAV3VoaeK9w71z36IGBYROM49h7JBkWTPmjBXy24jxpUEE7NlpVeerDKTZ9QEvTff4uUCNhftcPKuRYBwF_U39jmtaWoXz-BGCPXW63BHHXKYnbpPAfEcsvDxwZWc7etLc1DKSiFIt7lR-o2VPZtje3LxEP8woj-bpj0TA1I-zTE8WtR2uC',
  },
  {
    type: 'unregistered',
    camera: 'IN',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbxF13TC-TGl3iYGqv9BwP3pTe7GmU2x0lFTtO5cwbw9YB3Ut0DjjCksFKsy224XQlVBLk51sk-FK4aJwYsyD4lYIBnxBeI5LtlzZ1tIIggJP7WdjBAcoYP9HcMBIg8_pSvs4FecNsDRo3J63bIV3P7bw0RBrs-wwKUoCfILxhrqaHLylNGLWn7rODuA2hcdCNRtflB2vajz6YPCizUjWx70qXBn8aZpVYhYt3zVs2i60NAMjhPNav',
  },
  {
    type: 'entry',
    id: 'STU034',
    name: 'Priya S',
    dept: 'ECE',
    conf: 96,
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfrnZ34obnlgl7s4RcGye2SZnfbt40o8En1REB5YgCvpcydLV495EzQtJXEDSl-jUulybUkpeH_wSpI_Ogeq1jkI02eaNJxqPWBTIn6ub04_z3IZj9RnfTrEVKtkziPR850EAUc_DANmcsJpxp7cPFkXMuQqxBxGcGPGKRd-12BqZhzvjmy9eFgKsSt5iYn_k_h3KgOD-SdCZ0LeS3LBcCr7GPQzdqWWoTkq-yPFPLPEuc8T0',
  },
];
