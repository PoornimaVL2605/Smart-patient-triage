import { useEffect, useState } from "react";
import HomePage from "./HomePage";
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  FileText,
  HeartPulse,
  Hospital,
  Info,
  MapPin,
  Moon,
  Phone,
  Plus,
  ShieldAlert,
  Siren,
  Sun,
  UploadCloud,
  UserRound,
  X,
  Zap
} from "lucide-react";

const DEFAULT_FORM = {
  name: "",
  age: "",
  gender: "",
  symptomsText: "",
  symptoms: [],
  personal: "",
  guardian1: "",
  guardian2: ""
};

const DEFAULT_VITALS = {
  systolic: 120,
  diastolic: 80,
  heartRate: 72
};

const hospitals = [
  {
    name: "City General Hospital",
    distance: "1.8 km",
    eta: "8–12 min",
    phone: "+15550101001",
    x: 57,
    y: 38
  },
  {
    name: "St. Mary's Emergency Center",
    distance: "3.4 km",
    eta: "14–18 min",
    phone: "+15550101002",
    x: 30,
    y: 56
  },
  {
    name: "University Medical Center",
    distance: "5.7 km",
    eta: "20–26 min",
    phone: "+15550101003",
    x: 73,
    y: 72
  }
];

const diseaseProfiles = {
  cardiac: {
    primary: "Suspected Acute Coronary Syndrome",
    secondary: "Possible cardiac ischemia or unstable angina",
    explanation:
      "This prediction is based on chest pain, chest pressure, palpitations, or shortness of breath. These symptoms may occur when the heart muscle is not receiving enough oxygen-rich blood.",
    evidence: [
      {
        feature: "Chest pain or chest pressure",
        contribution: 88,
        explanation:
          "Chest pressure is a major warning feature associated with reduced blood flow to the heart."
      },
      {
        feature: "Shortness of breath",
        contribution: 76,
        explanation:
          "Breathing difficulty can occur when the heart is under acute stress or is not pumping effectively."
      },
      {
        feature: "Abnormal heart rate or blood pressure",
        contribution: 94,
        explanation:
          "A heart rate above 130 BPM or blood pressure above 180/120 mmHg indicates significant cardiovascular stress."
      }
    ],
    medicineReason:
      "No cardiac medicine should be self-prescribed from this prediction. Emergency clinicians may consider medicines such as aspirin or nitroglycerin only after reviewing allergies, bleeding risk, blood pressure, current medicines, and the confirmed diagnosis.",
    riskExplanation:
      "HIGH RISK was assigned because cardiac warning symptoms combined with abnormal vital-sign thresholds may indicate a time-sensitive emergency.",
    action:
      "Call local emergency services immediately if chest pain, severe shortness of breath, fainting, sweating, confusion, or pain spreading to the arm, jaw, back, or shoulder is present.",
    medicines: [
      "Emergency clinician assessment",
      "Do not self-prescribe cardiac medication",
      "Follow emergency operator instructions"
    ]
  },

  infection: {
    primary: "Probable Acute Respiratory or Viral Infection",
    secondary: "Possible dehydration or lower respiratory involvement",
    explanation:
      "This prediction is based on fever, cough, sore throat, chills, fatigue, or other symptoms commonly associated with an acute infectious illness.",
    evidence: [
      {
        feature: "Fever or chills",
        contribution: 78,
        explanation:
          "Fever or chills may indicate an active immune response to an infection."
      },
      {
        feature: "Cough or sore throat",
        contribution: 72,
        explanation:
          "Respiratory symptoms increase the likelihood of an upper or lower respiratory infection."
      },
      {
        feature: "Fatigue",
        contribution: 58,
        explanation:
          "Fatigue commonly occurs during systemic immune activation and fluid loss."
      }
    ],
    medicineReason:
      "Supportive care may include fluids, rest, and clinician-approved fever relief. Antibiotics are not automatically appropriate because many respiratory infections are viral.",
    riskExplanation:
      "MEDIUM RISK was assigned because the symptoms may require timely clinical assessment, especially when fever persists or breathing becomes difficult.",
    action:
      "Seek urgent medical care for severe breathing difficulty, blue lips, confusion, dehydration, persistent high fever, or rapidly worsening symptoms.",
    medicines: [
      "Fluids and rest",
      "Clinician-approved fever relief if appropriate",
      "Medical review if symptoms worsen"
    ]
  },

  nonspecific: {
    primary: "Non-specific Symptom Presentation",
    secondary: "Insufficient evidence for a specific condition",
    explanation:
      "The available symptoms do not strongly match one disease pattern. Additional medical history, physical examination, vital-sign review, and possibly laboratory testing are required.",
    evidence: [
      {
        feature: "Reported symptoms",
        contribution: 45,
        explanation:
          "The current symptom combination has limited specificity and can occur in several different conditions."
      },
      {
        feature: "Current vital signs",
        contribution: 28,
        explanation:
          "No critical vital-sign threshold was detected during the current simulated monitoring period."
      },
      {
        feature: "Available clinical information",
        contribution: 34,
        explanation:
          "A definitive assessment requires medical history, physical examination, medication review, allergy review, and diagnostic testing."
      }
    ],
    medicineReason:
      "No disease-specific medicine is recommended because the available information does not establish a safe diagnosis. Continue monitoring and consult a healthcare professional.",
    riskExplanation:
      "LOW RISK was assigned because no critical symptom pattern or abnormal vital threshold was detected. This does not rule out illness.",
    action:
      "Arrange a routine clinical review if symptoms persist, worsen, or interfere with normal activity.",
    medicines: [
      "Symptom monitoring",
      "Clinician-guided supportive care",
      "Routine clinical assessment if symptoms persist"
    ]
  }
};

const additionalDiseaseProfiles = {
  commonCold: {
    id: "commonCold",
    name: "Common Cold",
    summary: "A mild viral upper-respiratory infection.",
    description:
      "The common cold can cause a runny or blocked nose, sneezing, sore throat, mild cough, and fatigue. Symptoms usually improve over several days.",
    precautions: [
      "Rest and drink plenty of fluids.",
      "Wash hands often and avoid sharing cups or utensils.",
      "Seek care if breathing becomes difficult or symptoms keep worsening."
    ],
    medicines: [
      "Ask a pharmacist or clinician whether acetaminophen/paracetamol is appropriate for fever or discomfort.",
      "Saline nasal spray may help congestion.",
      "Do not give aspirin to children or teenagers without medical advice."
    ],
    matches: /cold|runny nose|blocked nose|sneez|congestion|sore throat|cough|fatigue/
  },
  influenza: {
    id: "influenza",
    name: "Influenza (Flu)",
    summary: "A contagious viral illness that often starts suddenly.",
    description:
      "Influenza commonly causes fever, chills, cough, sore throat, body aches, headache, and marked fatigue. Testing may be needed to distinguish it from other infections.",
    precautions: [
      "Rest, drink fluids, and limit close contact while feverish.",
      "Contact a clinician early if pregnant, elderly, immunocompromised, or living with a chronic condition.",
      "Get urgent help for breathing difficulty, confusion, or severe dehydration."
    ],
    medicines: [
      "A clinician may prescribe an antiviral when started early and when appropriate.",
      "Clinician-approved acetaminophen/paracetamol may help fever or aches.",
      "Antibiotics do not treat influenza unless a bacterial infection is also diagnosed."
    ],
    matches: /fever|chill|flu|body ache|muscle ache|headache|cough|sore throat|fatigue/
  },
  gastroenteritis: {
    id: "gastroenteritis",
    name: "Acute Gastroenteritis",
    summary: "Irritation or infection affecting the stomach and intestines.",
    description:
      "Gastroenteritis may cause nausea, vomiting, diarrhea, stomach cramps, and sometimes fever. The main short-term concern is loss of fluids and electrolytes.",
    precautions: [
      "Take small, frequent sips of oral rehydration solution or water.",
      "Wash hands carefully and avoid preparing food for others while sick.",
      "Seek urgent care for blood in stool, severe pain, fainting, or inability to keep fluids down."
    ],
    medicines: [
      "Oral rehydration solution is usually the priority.",
      "Ask a clinician before using anti-diarrheal medicines, especially with fever or blood in stool.",
      "Do not start antibiotics unless prescribed for a confirmed or strongly suspected bacterial cause."
    ],
    matches: /nausea|vomit|diarrhea|diarrhoea|stomach|abdominal|belly pain|cramp/
  },
  migraine: {
    id: "migraine",
    name: "Migraine",
    summary: "A recurring neurological headache pattern.",
    description:
      "Migraine can cause moderate to severe throbbing head pain, nausea, and sensitivity to light or sound. A new or sudden severe headache needs urgent assessment.",
    precautions: [
      "Rest in a quiet, dark room and keep hydrated.",
      "Track triggers, timing, and associated symptoms for a clinician.",
      "Call emergency services for a sudden worst-ever headache, weakness, confusion, or trouble speaking."
    ],
    medicines: [
      "A clinician or pharmacist can advise whether acetaminophen/paracetamol or ibuprofen is safe for you.",
      "Prescription migraine medicines may be appropriate after clinical assessment.",
      "Avoid frequent painkiller use because it can worsen headaches over time."
    ],
    matches: /headache|migraine|light sensitivity|sound sensitivity|nausea/
  },
  allergy: {
    id: "allergy",
    name: "Allergic Rhinitis",
    summary: "An allergic response causing nose and eye symptoms.",
    description:
      "Allergic rhinitis can cause sneezing, itchy or watery eyes, a runny nose, and nasal congestion after exposure to pollen, dust, pets, or other triggers.",
    precautions: [
      "Reduce exposure to the suspected trigger when possible.",
      "Seek emergency help for swelling of the lips or tongue, wheezing, or trouble breathing.",
      "Discuss persistent symptoms with a clinician."
    ],
    medicines: [
      "A pharmacist can advise on a non-drowsy antihistamine if appropriate.",
      "Saline nasal rinses or sprays may relieve congestion.",
      "Use steroid nasal sprays only as directed by a clinician or pharmacist."
    ],
    matches: /sneez|itchy|watery eyes|runny nose|congestion|allerg/
  }
};

function getPossibleDiseases(symptoms, criticalVitals) {
  const symptomText = symptoms.join(" ").toLowerCase();
  const possible = [];

  if (criticalVitals || /chest|pressure|palpitation|shortness|breath|heart pain/.test(symptomText)) {
    possible.push({
      id: "cardiac",
      name: "Possible Acute Coronary Syndrome",
      summary: diseaseProfiles.cardiac.secondary,
      description: diseaseProfiles.cardiac.explanation,
      precautions: [
        diseaseProfiles.cardiac.action,
        "Stop exertion, remain with someone, and do not drive yourself.",
        "Tell emergency clinicians about allergies, bleeding risk, and current medicines."
      ],
      medicines: [
        "Do not self-start heart medicines based on this result.",
        "Emergency clinicians may recommend treatment after checking allergies and medical history.",
        "Follow the emergency operator or clinician's instructions."
      ]
    });

    possible.push({
      id: "pericarditis",
      name: "Possible Pericarditis",
      summary: "Inflammation of the lining around the heart.",
      description:
        "Pericarditis can cause sharp chest pain that may worsen with deep breathing or lying down. A clinical examination and tests are needed to distinguish it from other urgent causes of chest pain.",
      precautions: [
        "Seek urgent medical assessment for new or unexplained heart-area pain.",
        "Rest and avoid strenuous activity until a clinician has assessed you.",
        "Call emergency services for severe pain, fainting, sweating, or breathing difficulty."
      ],
      medicines: [
        "Do not self-medicate for unexplained chest pain.",
        "A clinician may prescribe anti-inflammatory treatment after assessment.",
        "Use only medicines approved for you by a clinician."
      ]
    });

    possible.push({
      id: "costochondritis",
      name: "Possible Costochondritis",
      summary: "Inflammation where the ribs meet the breastbone.",
      description:
        "Costochondritis may cause localized chest-wall pain that is worse with movement or pressing on the area. Chest pain should still be evaluated because serious heart and lung conditions can feel similar.",
      precautions: [
        "Arrange a clinical assessment for new chest pain before assuming it is muscular.",
        "Avoid activities that clearly worsen the pain until assessed.",
        "Get emergency help if pain comes with shortness of breath, fainting, or sweating."
      ],
      medicines: [
        "Ask a clinician or pharmacist whether a suitable pain reliever is safe for you.",
        "Do not exceed the label dose or combine products with the same ingredient.",
        "Seek medical advice if pain continues or returns."
      ]
    });
  }

  if (/headache|migraine|head pain/.test(symptomText)) {
    possible.push({
      id: "migraine",
      name: "Possible Migraine",
      summary: "A neurological headache pattern that can include nausea and light sensitivity.",
      description:
        "Migraine can cause moderate to severe throbbing head pain, nausea, and sensitivity to light or sound. A new or sudden severe headache needs urgent assessment.",
      precautions: [
        "Rest in a quiet, dark room and keep hydrated.",
        "Record timing, triggers, and associated symptoms for a clinician.",
        "Call emergency services for a sudden worst-ever headache, weakness, confusion, or trouble speaking."
      ],
      medicines: [
        "Ask a clinician or pharmacist whether acetaminophen/paracetamol or ibuprofen is safe for you.",
        "Prescription migraine treatment may be appropriate after assessment.",
        "Avoid frequent painkiller use because it can worsen headaches over time."
      ]
    });

    possible.push({
      id: "tensionHeadache",
      name: "Possible Tension Headache",
      summary: "Pressure or tightness around the head, often linked with stress or muscle tension.",
      description:
        "Tension headaches often feel like pressure or a tight band around the head and may be associated with neck or shoulder tension. Recurrent or changing headaches need clinical review.",
      precautions: [
        "Rest, hydrate, and take breaks from screens or prolonged posture.",
        "Note stress, sleep, and activity patterns that occur before the headache.",
        "Seek urgent help if the headache is sudden, severe, or accompanied by neurological changes."
      ],
      medicines: [
        "Ask a clinician or pharmacist whether an over-the-counter pain reliever is appropriate.",
        "Follow the package directions and do not combine duplicate ingredients.",
        "Arrange a clinical review for frequent or persistent headaches."
      ]
    });

    possible.push({
      id: "sinusitis",
      name: "Possible Sinusitis",
      summary: "Inflammation or infection of the sinuses that may cause facial pressure and headache.",
      description:
        "Sinusitis may cause facial pressure, nasal congestion, reduced sense of smell, and headache, sometimes after a cold. A clinician can determine whether it is viral or bacterial.",
      precautions: [
        "Drink fluids and use gentle humidified air if it is comfortable.",
        "Arrange care if symptoms last, recur frequently, or become severe.",
        "Seek urgent help for swelling around the eyes, vision changes, or confusion."
      ],
      medicines: [
        "Ask a pharmacist about saline nasal spray or rinse.",
        "Use pain relief only if it is safe for you and follow the label directions.",
        "Antibiotics require a clinician's assessment and prescription."
      ]
    });
  }

  if (/fever|cough|sore throat|fatigue|chill|flu|infection|body ache|cold/.test(symptomText)) {
    possible.push({
      id: "infection",
      name: "Acute Respiratory or Viral Infection",
      summary: diseaseProfiles.infection.secondary,
      description: diseaseProfiles.infection.explanation,
      precautions: [
        diseaseProfiles.infection.action,
        "Rest, drink fluids, and reduce close contact while feverish.",
        "Arrange clinical review if fever persists or symptoms rapidly worsen."
      ],
      medicines: diseaseProfiles.infection.medicines
    });
  }

  Object.values(additionalDiseaseProfiles).forEach((profile) => {
    if (profile.matches.test(symptomText)) {
      possible.push({
        id: profile.id,
        name: profile.name,
        summary: profile.summary,
        description: profile.description,
        precautions: profile.precautions,
        medicines: profile.medicines
      });
    }
  });

  if (possible.length === 0) {
    possible.push({
      id: "nonspecific",
      name: diseaseProfiles.nonspecific.primary,
      summary: diseaseProfiles.nonspecific.secondary,
      description: diseaseProfiles.nonspecific.explanation,
      precautions: [
        diseaseProfiles.nonspecific.action,
        "Record when symptoms started and what makes them better or worse.",
        "Seek urgent help if severe or rapidly worsening symptoms appear."
      ],
      medicines: [
        "Do not start disease-specific medicine without a confirmed diagnosis.",
        "Ask a clinician or pharmacist about safe symptom relief.",
        "Follow up if symptoms persist or worsen."
      ]
    });
  }

  const fallbackDiseases = [
    {
      id: "viralIllness",
      name: "Possible Viral Illness",
      summary: "A broad viral condition that can cause several changing symptoms.",
      description: "Many viruses cause non-specific symptoms. Examination and testing may be needed to identify the cause.",
      precautions: ["Rest and drink fluids.", "Limit close contact if fever or respiratory symptoms are present.", "Seek care for worsening or severe symptoms."],
      medicines: ["Ask a clinician or pharmacist about safe symptom relief.", "Do not use antibiotics unless prescribed.", "Follow the label directions for any approved over-the-counter medicine."]
    },
    {
      id: "dehydration",
      name: "Possible Dehydration",
      summary: "Low body fluid levels that can accompany many illnesses.",
      description: "Dehydration may cause tiredness, dizziness, headache, dry mouth, or reduced urination and can worsen during illness.",
      precautions: ["Take frequent small sips of water or oral rehydration solution.", "Seek urgent care for fainting, confusion, or inability to keep fluids down.", "Monitor urination and worsening weakness."],
      medicines: ["Oral rehydration solution may help replace fluids and electrolytes.", "Do not take medicine for an unclear symptom without professional advice.", "Ask a clinician if vomiting prevents drinking."]
    },
    {
      id: "nonspecificSymptoms",
      name: "Non-specific Symptom Presentation",
      summary: "The reported symptom needs more history and examination.",
      description: "The available information is not enough to identify one condition safely. A healthcare professional may need to perform an examination or tests.",
      precautions: ["Record when symptoms began and what changes them.", "Arrange a clinical review if symptoms continue.", "Contact emergency services for sudden severe symptoms."],
      medicines: ["Do not self-prescribe disease-specific medicine.", "Ask a clinician or pharmacist about appropriate symptom relief.", "Use medicines only as directed on the label or prescription."]
    }
  ];

  fallbackDiseases.forEach((disease) => {
    if (possible.length < 3 && !possible.some((item) => item.id === disease.id)) {
      possible.push(disease);
    }
  });

  return possible;
}

function getStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function Card({ children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="rounded-xl bg-cyan-100 p-2 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
        <Icon size={21} />
      </div>

      <div>
        <h2 className="font-bold text-slate-900 dark:text-white">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function Badge({ children, color = "gray" }) {
  const colors = {
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    yellow:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
    red: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
    gray:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${colors[color]}`}>
      {children}
    </span>
  );
}

function VitalCard({ title, value, unit, danger = false }) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        danger
          ? "border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-500/10"
          : "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
      }`}
    >
      <p className="text-xs font-bold uppercase text-slate-500">{title}</p>

      <p
        className={`mt-2 text-2xl font-black ${
          danger
            ? "text-red-600 dark:text-red-400"
            : "text-slate-900 dark:text-white"
        }`}
      >
        {value}
      </p>

      <p className="text-xs text-slate-500">{unit}</p>
    </div>
  );
}

function DiseaseDetailsPage({ disease, onBack }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 lg:px-8">
          <button
            onClick={onBack}
            className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-bold text-white"
          >
            Back to diseases
          </button>
          <span className="text-sm font-semibold text-slate-500">Disease details</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 lg:px-8">
        <Card>
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-600">
            Selected possible condition
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
            {disease.name}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            {disease.description}
          </p>
        </Card>

        <Card>
          <SectionTitle
            icon={ShieldAlert}
            title="Precautions"
            subtitle="Important steps and warning signs for this condition."
          />
          <ul className="space-y-3">
            {disease.precautions.map((precaution) => (
              <li key={precaution} className="flex gap-3 text-sm leading-6">
                <ShieldAlert size={18} className="mt-1 shrink-0 text-amber-600" />
                <span>{precaution}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle
            icon={Info}
            title="Basic medicine guidance"
            subtitle="This is general education, not a prescription. Confirm medicines with a clinician or pharmacist."
          />
          <ul className="space-y-3">
            {(disease.medicines ?? [
              "Ask a clinician or pharmacist which symptom relief is safe for you.",
              "Do not start disease-specific treatment without a confirmed diagnosis."
            ]).map((medicine) => (
              <li key={medicine} className="flex gap-3 text-sm leading-6">
                <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
                <span>{medicine}</span>
              </li>
            ))}
          </ul>
        </Card>

        <p className="text-xs leading-5 text-amber-700 dark:text-amber-300">
          This page provides possible conditions, not a confirmed diagnosis. Seek emergency care for severe, sudden, or rapidly worsening symptoms.
        </p>
      </main>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [darkMode, setDarkMode] = useState(() =>
    getStorage("triage-dark-mode", false)
  );

  const [form, setForm] = useState(() =>
    getStorage("triage-intake", DEFAULT_FORM)
  );

  const [tagInput, setTagInput] = useState("");

  const [uploadedFile, setUploadedFile] = useState(() =>
    getStorage("triage-uploaded-file", null)
  );

  const [vitals] = useState(() =>
    getStorage("triage-vitals", DEFAULT_VITALS)
  );

  const [alert, setAlert] = useState(null);

  const [alertHistory, setAlertHistory] = useState(() =>
    getStorage("triage-alert-history", [])
  );

  const [triage, setTriage] = useState(() =>
    getStorage("triage-record", null)
  );

  const [selectedDiseaseId, setSelectedDiseaseId] = useState(null);

  const [location, setLocation] = useState(null);

  const [selectedHospital, setSelectedHospital] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    setStorage("triage-dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    setStorage("triage-intake", form);
  }, [form]);

  useEffect(() => {
    setStorage("triage-uploaded-file", uploadedFile);
  }, [uploadedFile]);

  useEffect(() => {
    setStorage("triage-vitals", vitals);
  }, [vitals]);

  useEffect(() => {
    setStorage("triage-alert-history", alertHistory);
  }, [alertHistory]);

  useEffect(() => {
    setStorage("triage-record", triage);
  }, [triage]);

  function isAbnormal(currentVitals) {
    return (
      currentVitals.heartRate > 130 ||
      currentVitals.systolic > 180 ||
      currentVitals.diastolic > 120
    );
  }

  useEffect(() => {
    if (!alert || alert.acknowledged || alert.escalated) {
      return undefined;
    }

    if (alert.seconds <= 0) {
      const escalatedAlert = {
        ...alert,
        level: 2,
        escalated: true,
        timestamp: new Date().toISOString()
      };

      const escalationTimer = setTimeout(() => {
        setAlert(escalatedAlert);
        setAlertHistory((history) =>
          [escalatedAlert, ...history].slice(0, 20)
        );
      }, 0);

      return () => clearTimeout(escalationTimer);
    }

    const timer = setTimeout(() => {
      setAlert((currentAlert) =>
        currentAlert
          ? {
              ...currentAlert,
              seconds: currentAlert.seconds - 1
            }
          : null
      );
    }, 1000);

    return () => clearTimeout(timer);
  }, [alert]);

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value
    }));
  }

  function addSymptom(value = tagInput) {
    const symptom = value.trim().toLowerCase();

    if (!symptom) {
      return;
    }

    setForm((currentForm) => {
      if (currentForm.symptoms.includes(symptom)) {
        return currentForm;
      }

      return {
        ...currentForm,
        symptoms: [...currentForm.symptoms, symptom]
      };
    });

    setTagInput("");
  }

  function removeSymptom(symptom) {
    setForm((currentForm) => ({
      ...currentForm,
      symptoms: currentForm.symptoms.filter((item) => item !== symptom)
    }));
  }

  function handleFileUpload(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg"
    ];

    if (!allowedTypes.includes(file.type)) {
      window.alert("Only PDF, PNG, and JPG files are supported.");
      return;
    }

    setUploadedFile({
      name: file.name,
      type: file.type,
      size: file.size,
      status: "Parsed successfully",
      uploadedAt: new Date().toISOString()
    });
  }

  function acknowledgeAlert() {
    if (!alert) {
      return;
    }

    const acknowledgedAlert = {
      ...alert,
      acknowledged: true,
      timestamp: new Date().toISOString()
    };

    setAlert(acknowledgedAlert);

    setAlertHistory((history) =>
      [acknowledgedAlert, ...history].slice(0, 20)
    );
  }

  function submitTriage(event) {
    event.preventDefault();

    const missingFields = [];

    if (!form.name.trim()) {
      missingFields.push("Patient Full Name");
    }

    if (!form.age) {
      missingFields.push("Age");
    }

    if (!form.gender) {
      missingFields.push("Gender");
    }

    if (!form.symptoms.length && !form.symptomsText.trim()) {
      missingFields.push("Primary Symptoms");
    }

    if (!/^\d{10}$/.test(form.personal)) {
      missingFields.push("Personal Mobile Number");
    }

    if (!/^\d{10}$/.test(form.guardian1)) {
      missingFields.push("Guardian Mobile Number 1");
    }

    if (!/^\d{10}$/.test(form.guardian2)) {
      missingFields.push("Guardian Mobile Number 2");
    }

    if (missingFields.length > 0) {
      window.alert(
        `Please complete the following fields:\n\n${missingFields.join("\n")}`
      );
      return;
    }

    const textareaSymptoms = form.symptomsText
      .split(/[,;\n]+/)
      .map((symptom) => symptom.trim().toLowerCase())
      .filter(Boolean);

    const allSymptoms = [
      ...new Set([...form.symptoms, ...textareaSymptoms])
    ];

    const completeSymptoms = allSymptoms.join(" ").toLowerCase();

    const cardiacSymptoms =
      /chest|chest pain|pressure|angina|palpitation|palpitations|shortness|breath|breathing difficulty|heart pain/.test(
        completeSymptoms
      );

    const infectionSymptoms =
      /fever|cough|sore throat|sore|fatigue|chill|chills|flu|infection|body ache|cold/.test(
        completeSymptoms
      );

    const criticalVitals = isAbnormal(vitals);

    const risk =
      criticalVitals || cardiacSymptoms
        ? "HIGH RISK"
        : infectionSymptoms
          ? "MEDIUM RISK"
          : "LOW RISK";

    const selectedProfile = cardiacSymptoms
      ? diseaseProfiles.cardiac
      : infectionSymptoms
        ? diseaseProfiles.infection
        : diseaseProfiles.nonspecific;

    const possibleDiseases = getPossibleDiseases(allSymptoms, criticalVitals);

    const result = {
      createdAt: new Date().toISOString(),
      patientName: form.name,
      patientAge: form.age,
      patientGender: form.gender,
      submittedSymptoms: allSymptoms,
      risk,
      condition: selectedProfile.primary,
      secondary: selectedProfile.secondary,
      diseaseExplanation: selectedProfile.explanation,
      evidence: selectedProfile.evidence,
      medicineReason: selectedProfile.medicineReason,
      riskExplanation: criticalVitals
        ? "HIGH RISK was assigned because the current vital signs exceeded an emergency threshold. A heart rate above 130 BPM or blood pressure above 180/120 mmHg requires immediate professional assessment."
        : selectedProfile.riskExplanation,
      recommendedAction: selectedProfile.action,
      possibleDiseases,
      currentVitals: {
        systolic: vitals.systolic,
        diastolic: vitals.diastolic,
        heartRate: vitals.heartRate
      }
    };

    setTriage(result);
  setSelectedDiseaseId(possibleDiseases[0]?.id ?? null);

    setTimeout(() => {
      document
        .getElementById("triage-result")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
    }, 100);
  }

  function detectLocation() {
    if (!navigator.geolocation) {
      setLocation({
        label: "Default clinical region",
        latitude: 40.7128,
        longitude: -74.006
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          label: "Current device location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      () => {
        setLocation({
          label: "Default clinical region",
          latitude: 40.7128,
          longitude: -74.006
        });
      }
    );
  }

  const riskColor =
    triage?.risk === "HIGH RISK"
      ? "red"
      : triage?.risk === "MEDIUM RISK"
        ? "yellow"
        : "green";

  const selectedDisease = triage?.possibleDiseases?.find(
    (disease) => disease.id === selectedDiseaseId
  ) ?? triage?.possibleDiseases?.[0];

  if (view === "home") {
    return <HomePage onOpenTriage={() => setView("triage")} />;
  }

  if (view === "disease-details" && selectedDisease) {
    return (
      <DiseaseDetailsPage
        disease={selectedDisease}
        onBack={() => setView("triage")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("home")}
              className="rounded-xl bg-cyan-600 p-2 text-white"
              aria-label="Back to Careline home"
            >
              <HeartPulse size={25} />
            </button>

            <div>
              <h1 className="text-lg font-black text-slate-950 dark:text-white">
                AI-Powered Smart Patient Triage
              </h1>

              <p className="hidden text-xs text-slate-500 sm:block">
                Explainable clinical decision-support dashboard
              </p>
            </div>
          </div>

          <button
            onClick={() => setDarkMode((value) => !value)}
            className="rounded-lg border border-slate-300 p-2 dark:border-slate-700"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {alert && !alert.acknowledged && (
        <div className="sticky top-[74px] z-30 border-b border-red-300 bg-red-600 px-4 py-3 text-white shadow-lg">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Siren className="animate-pulse" />

              <div>
                <strong>
                  {alert.escalated
                    ? "LEVEL 2 EMERGENCY ESCALATION ACTIVE"
                    : "LEVEL 1 EMERGENCY ALERT"}
                </strong>

                <p className="text-sm text-red-100">
                  {alert.escalated
                    ? `Fallback alerts sent to Guardian 1: ${form.guardian1} and Guardian 2: ${form.guardian2}.`
                    : `Primary SMS and call notification simulated for ${form.personal}.`}
                </p>
              </div>
            </div>

            {!alert.escalated && (
              <button
                onClick={acknowledgeAlert}
                className="rounded-lg bg-white px-4 py-2 font-bold text-red-700"
              >
                Acknowledge Alert ({alert.seconds}s)
              </button>
            )}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 lg:px-8">
        <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
          <Card>
            <SectionTitle
              icon={UserRound}
              title="Patient Intake & Data Collection"
              subtitle="Enter patient information and symptoms for explainable triage analysis."
            />

            <form onSubmit={submitTriage} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="sm:col-span-2">
                  <span className="label">Patient Full Name</span>

                  <input
                    className="input"
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    placeholder="Enter full name"
                  />
                </label>

                <label>
                  <span className="label">Age</span>

                  <input
                    className="input"
                    type="number"
                    min="0"
                    max="120"
                    value={form.age}
                    onChange={(event) =>
                      updateField("age", event.target.value)
                    }
                    placeholder="Years"
                  />
                </label>
              </div>

              <label>
                <span className="label">Gender</span>

                <select
                  className="input"
                  value={form.gender}
                  onChange={(event) =>
                    updateField("gender", event.target.value)
                  }
                >
                  <option value="">Select gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </label>

              <div>
                <span className="label">Primary Symptoms</span>

                <div className="mb-2 flex flex-wrap gap-2">
                  {form.symptoms.map((symptom) => (
                    <button
                      type="button"
                      key={symptom}
                      onClick={() => removeSymptom(symptom)}
                      className="flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-1 text-sm text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-200"
                    >
                      {symptom}
                      <X size={13} />
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    className="input"
                    value={tagInput}
                    onChange={(event) => setTagInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addSymptom();
                      }
                    }}
                    placeholder="Type a symptom and press Enter"
                  />

                  <button
                    type="button"
                    onClick={() => addSymptom()}
                    className="rounded-lg bg-cyan-600 px-3 text-white"
                  >
                    <Plus />
                  </button>
                </div>

                <textarea
                  className="input mt-3 min-h-28"
                  value={form.symptomsText}
                  onChange={(event) =>
                    updateField("symptomsText", event.target.value)
                  }
                  placeholder="Or type symptoms here, for example: chest pain, shortness of breath, sweating"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["personal", "Personal Mobile Number"],
                  ["guardian1", "Guardian Mobile Number 1"],
                  ["guardian2", "Guardian Mobile Number 2"]
                ].map(([field, label]) => (
                  <label key={field}>
                    <span className="label">{label}</span>

                    <input
                      className="input"
                      inputMode="numeric"
                      maxLength="10"
                      value={form[field]}
                      onChange={(event) =>
                        updateField(
                          field,
                          event.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      placeholder="10-digit number"
                    />

                    <span className="mt-1 block text-xs text-slate-500">
                      {form[field].length}/10 digits
                    </span>
                  </label>
                ))}
              </div>

              <div>
                <span className="label">Medical History File Upload</span>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-6 text-center hover:border-cyan-500 dark:border-slate-700">
                  <UploadCloud className="mb-2 text-cyan-600" />

                  <span className="font-semibold">
                    Drag and drop or click to upload
                  </span>

                  <span className="text-xs text-slate-500">
                    Supported files: PDF, PNG, JPG
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>

                {uploadedFile && (
                  <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">
                    <span className="flex items-center gap-2">
                      <FileText size={17} />
                      {uploadedFile.name}
                    </span>

                    <Badge color="green">
                      {uploadedFile.status}
                    </Badge>
                  </div>
                )}
              </div>

              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 font-bold text-white hover:bg-cyan-700">
                <Zap size={18} />
                Analyze Patient with Explainable AI
                <ChevronRight size={18} />
              </button>
            </form>
          </Card>

          <Card>
            <SectionTitle
              icon={Activity}
              title="24/7 Live Vital Monitoring"
              subtitle="Simulated continuous blood-pressure and heart-rate stream."
            />

            <div className="mb-5 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              Stable readings
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <VitalCard
                title="Blood Pressure"
                value={`${vitals.systolic}/${vitals.diastolic}`}
                unit="mmHg"
                danger={
                  vitals.systolic > 180 || vitals.diastolic > 120
                }
              />

              <VitalCard
                title="Heart Rate"
                value={vitals.heartRate}
                unit="BPM"
                danger={vitals.heartRate > 130}
              />

              <VitalCard
                title="Stream"
                value="24/7"
                unit="simulation"
              />
            </div>

            <div
              className={`mt-5 rounded-xl p-4 ${
                isAbnormal(vitals)
                  ? "bg-red-50 text-red-800 dark:bg-red-500/10 dark:text-red-200"
                  : "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200"
              }`}
            >
              <div className="flex gap-3">
                <ShieldAlert />

                <div>
                  <strong>
                    {isAbnormal(vitals)
                      ? "Abnormal vital threshold detected"
                      : "Vitals within configured thresholds"}
                  </strong>

                  <p className="mt-1 text-sm opacity-80">
                    Emergency thresholds: HR above 130 BPM or BP above
                    180/120 mmHg.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t pt-4 dark:border-slate-800">
              <h3 className="mb-3 font-bold">Alert history</h3>

              {alertHistory.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No alerts recorded.
                </p>
              ) : (
                <div className="space-y-2">
                  {alertHistory.slice(0, 5).map((item, index) => (
                    <div
                      key={`${item.timestamp}-${index}`}
                      className="flex justify-between rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800"
                    >
                      <span>
                        Level {item.level} ·{" "}
                        {item.escalated
                          ? "Escalated to guardians"
                          : item.acknowledged
                            ? "Acknowledged"
                            : "Sent"}
                      </span>

                      <span>
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>

        {triage && (
          <div
            id="triage-result"
            className="grid scroll-mt-24 gap-6 xl:grid-cols-[.85fr_1.15fr]"
          >
            {triage.possibleDiseases?.length > 0 && (
              <Card className="xl:col-span-2">
                <SectionTitle
                  icon={HeartPulse}
                  title="Possible Conditions"
                  subtitle="Select a condition to review its description, then open Precautions for safety guidance."
                />

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {triage.possibleDiseases.map((disease) => (
                    <button
                      type="button"
                      key={disease.id}
                      onClick={() => {
                        setSelectedDiseaseId(disease.id);
                        setView("disease-details");
                      }}
                      className={`rounded-xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-sm ${
                        selectedDisease?.id === disease.id
                          ? "border-cyan-500 bg-cyan-50 ring-2 ring-cyan-100 dark:bg-cyan-500/10 dark:ring-cyan-900"
                          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <strong className="text-sm text-slate-900 dark:text-white">
                          {disease.name}
                        </strong>
                        <ChevronRight size={17} className="shrink-0 text-cyan-600" />
                      </span>
                      <span className="mt-2 block text-xs leading-5 text-slate-500">
                        {disease.summary}
                      </span>
                    </button>
                  ))}
                </div>

                {selectedDisease && (
                  <div className="mt-6 grid gap-5 border-t border-slate-200 pt-6 dark:border-slate-700 lg:grid-cols-[1.1fr_.9fr]">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-cyan-600">
                        Selected condition
                      </p>
                      <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                        {selectedDisease.name}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {selectedDisease.description}
                      </p>

                      <details className="mt-5 rounded-xl bg-amber-50 p-4 dark:bg-amber-500/10">
                        <summary className="cursor-pointer font-bold text-amber-900 dark:text-amber-200">
                          Precautions
                        </summary>
                        <ul className="mt-3 space-y-2 text-sm leading-5 text-amber-900 dark:text-amber-100">
                          {selectedDisease.precautions.map((precaution) => (
                            <li key={precaution} className="flex gap-2">
                              <ShieldAlert size={16} className="mt-0.5 shrink-0" />
                              <span>{precaution}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  </div>
                )}
              </Card>
            )}

            <Card>
              <SectionTitle
                icon={Zap}
                title="AI Disease Prediction"
                subtitle="Disease-specific prediction and clinical reasoning."
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">
                    Predicted primary condition
                  </p>

                  <h2 className="mt-1 text-xl font-black text-slate-900 dark:text-white">
                    {triage.condition}
                  </h2>
                </div>

                <Badge color={riskColor}>{triage.risk}</Badge>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Secondary probable condition
                </p>

                <p className="mt-1 font-semibold">
                  {triage.secondary}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-cyan-50 p-4 dark:bg-cyan-500/10">
                <h3 className="font-bold">
                  Disease explanation
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                  {triage.diseaseExplanation}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                <strong>Recommended next action:</strong> {triage.recommendedAction}
              </div>

              <p className="mt-5 flex gap-2 text-xs text-amber-700 dark:text-amber-300">
                <Info size={16} />
                This is a suspected condition, not a confirmed diagnosis or
                prescription. A licensed clinician must make the final decision.
              </p>
            </Card>

            <Card>
              <SectionTitle
                icon={Info}
                title="Explainable AI Diagnostic Breakdown"
                subtitle="The system explains exactly how symptoms and vital signs influenced the prediction."
              />

              <div className="space-y-7">
                <div>
                  <h3 className="mb-2 font-bold">
                    Why was this disease predicted?
                  </h3>

                  <div className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-500/10">
                    <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {triage.diseaseExplanation}
                    </p>
                  </div>

                  <div className="mt-4 space-y-5">
                    {triage.evidence.map((item) => (
                      <div key={item.feature}>
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold">
                            {item.feature}
                          </span>

                          <span className="text-sm font-black text-cyan-600">
                            {item.contribution}% influence
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                          <div
                            className="h-full rounded-full bg-cyan-600 transition-all"
                            style={{
                              width: `${item.contribution}%`
                            }}
                          />
                        </div>

                        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-bold">
                    Why was this risk tier assigned?
                  </h3>

                  <div
                    className={`rounded-xl p-4 text-sm leading-6 ${
                      triage.risk === "HIGH RISK"
                        ? "bg-red-50 text-red-800 dark:bg-red-500/10 dark:text-red-200"
                        : triage.risk === "MEDIUM RISK"
                          ? "bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
                          : "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200"
                    }`}
                  >
                    {triage.riskExplanation}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-bold">
                    Recommended next action
                  </h3>

                  <div className="rounded-xl bg-slate-100 p-4 text-sm leading-6 dark:bg-slate-800">
                    {triage.recommendedAction}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        <Card>
          <SectionTitle
            icon={Hospital}
            title="Nearest Hospitals Finder"
            subtitle="Find emergency facilities, call hospitals, and open driving routes."
          />

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={17} />
              {location ? location.label : "Location not detected"}
            </div>

            <button
              onClick={detectLocation}
              className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-bold text-white"
            >
              Use my location
            </button>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-[#dcebe5] dark:border-slate-700 dark:bg-[#19302e]">
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "linear-gradient(35deg, transparent 47%, #fff 48%, #fff 51%, transparent 52%), linear-gradient(115deg, transparent 47%, #fff 48%, #fff 51%, transparent 52%)",
                  backgroundSize: "110px 90px"
                }}
              />

              <div className="absolute left-[48%] top-[45%] rounded-full border-4 border-white bg-cyan-600 p-2 text-white shadow-lg">
                <MapPin size={22} />
              </div>

              {hospitals.map((hospital) => (
                <button
                  key={hospital.name}
                  onClick={() => setSelectedHospital(hospital.name)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2 text-white shadow-lg transition hover:scale-110 ${
                    selectedHospital === hospital.name
                      ? "bg-cyan-600"
                      : "bg-red-600"
                  }`}
                  style={{
                    left: `${hospital.x}%`,
                    top: `${hospital.y}%`
                  }}
                  title={hospital.name}
                >
                  <Hospital size={17} />
                </button>
              ))}

              <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700">
                Interactive hospital map view
              </div>
            </div>

            <div className="space-y-3">
              {hospitals.map((hospital) => (
                <div
                  key={hospital.name}
                  className={`rounded-xl border p-4 dark:border-slate-700 ${
                    selectedHospital === hospital.name
                      ? "border-cyan-500 bg-cyan-50 dark:bg-cyan-500/10"
                      : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{hospital.name}</h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {hospital.distance} · Emergency response ETA{" "}
                        {hospital.eta}
                      </p>
                    </div>

                    <Badge color="red">24/7 ER</Badge>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <a
                      href={`tel:${hospital.phone}`}
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-600 px-2 py-2 text-xs font-bold text-white"
                    >
                      <Phone size={14} />
                      Call
                    </a>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        hospital.name
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-cyan-600 px-2 py-2 text-xs font-bold text-white"
                    >
                      <MapPin size={14} />
                      Route
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-slate-800">
        AI-Powered Smart Patient Triage System · Decision support only ·
        Contact local emergency services for urgent symptoms.
      </footer>

      <style>{`
        .label {
          display: block;
          margin-bottom: 0.4rem;
          font-size: 0.875rem;
          font-weight: 700;
          color: rgb(71 85 105);
        }

        .dark .label {
          color: rgb(203 213 225);
        }

        .input {
          width: 100%;
          border-radius: 0.65rem;
          border: 1px solid rgb(203 213 225);
          background: white;
          padding: 0.7rem 0.8rem;
          outline: none;
        }

        .dark .input {
          border-color: rgb(51 65 85);
          background: rgb(15 23 42);
          color: white;
        }

        .input:focus {
          border-color: rgb(8 145 178);
          box-shadow: 0 0 0 3px rgb(6 182 212 / 0.15);
        }
      `}</style>
    </div>
  );
}