export type ProjectSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { caption: string; columns: string[]; rows: string[][] };
  visual?: { src: string; alt: string; caption: string };
};
export type ProjectCard = {
  title: string;
  description: string;
  highlights: [string, string];
  tags: [string, string, string];
};
export type ProjectGlance = {
  problem: string;
  dataset: string;
  methods: string;
  finding: string;
  technologies: string[];
};
export type Project = {
  slug: string;
  name: string;
  title: string;
  category?: string;
  seoTitle?: string;
  summary: string;
  card: ProjectCard;
  glance: ProjectGlance;
  image: string;
  imageAlt: string;
  tags: string[];
  highlights: string[];
  github: string;
  live: string;
  sections: ProjectSection[];
  results: { value: string; label: string; note?: string }[];
  architecture: string[];
  limitations: string[];
  sources: { label: string; url: string }[];
};

const industrialGuard = "https://github.com/Priynka-Roy/Predictive-Maintenance-and-Equipment-Health-Monitoring";
const industrialDocs = `${industrialGuard}/blob/main/explainable-predictive-maintenance/docs`;
const enerTwin = "https://github.com/Priynka-Roy/Industrial-Energy-Analytics-and-Operations-Optimization";
const energyDocs = `${enerTwin}/blob/main/docs`;
const creditRisk = "https://github.com/Priynka-Roy/Credit-Risk-Analytics-and-Model-Validation";
const creditDocs = `${creditRisk}/blob/c561888742e020a52448df28fffa6a1986bfbbc0/docs`;

const actuaryLab = "https://github.com/Priynka-Roy/Insuarance-and-Actuarial-Analytics";
const actuaryRevision = "726b2474f9a93aee2e99a6bebca6148584618013";
const actuaryDocs = `${actuaryLab}/blob/${actuaryRevision}/docs`;

const survivalCare = "https://github.com/Priynka-Roy/Clinical-Survival-Analysis-and-Prognostic-Modeling";
const survivalRevision = "780aa7907fdcf2cfd811bb220c7edbcdc9974cc9";
const survivalEvidence = `${survivalCare}/blob/${survivalRevision}`;
const survivalDocs = `${survivalEvidence}/docs`;
const aeroInsight = "https://github.com/Priynka-Roy/Airline-Operations-and-Flight-Analytics";
const aeroRevision = "1f02a67ce5103dce84499d490cc7c3e23b608246";
const aeroEvidence = `${aeroInsight}/blob/${aeroRevision}`;
const aeroDocs = `${aeroEvidence}/docs`;

export const projects: Project[] = [
  {
    slug: "industrialguard-ai",
    name: "IndustrialGuard AI",
    card: {
      title: "Predictive Maintenance & Equipment Health Monitoring",
      description: "Historical compressor monitoring with interpretable anomaly detection and chronological evaluation.",
      highlights: ["1.52 million real sensor readings", "Chronological monitoring evaluation"],
      tags: ["Python", "scikit-learn", "Streamlit"],
    },
    glance: {
      problem: "Identify unusual compressor behavior and assess the inspection workload created by alerts.",
      dataset: "UCI MetroPT-3: 1,516,948 sensor readings from one compressor in 2020.",
      methods: "Robust deviations, regularized covariance, Isolation Forest, causal features, and chronological calibration.",
      finding: "Selected policy overlaps 1 of 3 retrospective reported intervals, with 15 unannotated alert episodes; no general failure-prediction claim.",
      technologies: ["Python", "pandas", "scikit-learn", "Streamlit"],
    },
    title: "Explainable Predictive Maintenance & Equipment Health Monitoring",
    summary: "A historical condition-monitoring application that brings real compressor telemetry, statistical anomaly detection, and transparent model evidence into one reviewable workflow.",
    image: "/images/industrialguard.jpg",
    imageAlt: "Actual IndustrialGuard AI application overview with compressor monitoring charts",
    tags: ["Python", "scikit-learn", "Statistical monitoring", "Isolation Forest", "Streamlit"],
    highlights: ["1.52 million real compressor readings", "Causal features and chronological evaluation", "Explainable monitoring with explicit evidence limits"],
    github: industrialGuard,
    live: "https://industrialguard-predictive-maintenance-fm5zvs3pfvs.streamlit.app/",
    sections: [
      {
        title: "The industrial question",
        paragraphs: ["Which changes in pressure, current, and temperature merit investigation, and how much inspection workload do alerts create? IndustrialGuard AI explores that question using one metro train's air-compressor auxiliary power unit. It supports historical review rather than claiming reliable failure forecasting."],
      },
      {
        title: "Real telemetry, careful provenance",
        paragraphs: ["The UCI MetroPT-3 dataset contains 1,516,948 original readings from February–September 2020, with seven analogue sensors and eight digital channels. Source bytes are preserved, missing observation periods remain explicit, and the application uses five-minute aggregates with causal features.", "The source is attributed to Davari, Veloso, Ribeiro, and Gama (2021), DOI 10.24432/C5VW3R, under CC BY 4.0. Labels from the separate 2022 data release are not imported into this history."],
      },
      {
        title: "Statistical and machine learning methods",
        paragraphs: ["Version 2 compares global robust deviations, regularized multivariate covariance, regime-relative references, and Isolation Forest. Original, raw, pressure-engineered, and reduced feature sets expose the effect of representation choices.", "Training-fitted transformations, gap-reset rolling features, calibration quantiles, and persistence rules preserve the information available at each historical observation. Reference deviations and covariance components help explain unusual measurements without claiming physical causes."],
        bullets: ["Training-only feature selection and scaling", "Calibration-only thresholds at 0.98/0.995 quantiles", "Predeclared workload and persistence comparisons"],
      },
      {
        title: "Evaluation and actual findings",
        paragraphs: ["February supplies training, March calibration, and April primary development, alongside an earlier chronological fold. Model and policy selection uses pre-May development evidence. May–September had already been inspected in Version 1, so Version 2 calls it a retrospective benchmark, not a fresh holdout.", "The selected covariance policy overlaps 0 of 1 April development events and 1 of 3 retrospective reported intervals, with 15 unannotated episodes. Reduced Isolation Forest overlaps 2 of 3 retrospectively with 22 unannotated episodes, but the predeclared workload objective does not select it.", "A covariance warning appears 40 minutes before the July reported onset. This descriptive retrospective overlap may be coincidental; four sparse reported intervals on one machine cannot establish reliable early-warning performance. Unannotated alerts are not confirmed false alarms."],
      },
      {
        title: "From analysis to an application",
        paragraphs: ["Eight Streamlit sections connect sensor exploration, anomaly scores, calibration-relative equipment health, explanations, illustrative maintenance decisions, and versioned performance. Portable saved artifacts keep startup separate from model fitting and raw-data downloads.", "The project demonstrates an end-to-end analytical system: official-source ingestion, data audits, controlled experiments, reproducible metrics, tests, and transparent documentation."],
      },
    ],
    results: [
      { value: "1,516,948", label: "Original sensor readings", note: "One compressor APU; not an independent sample of machines." },
      { value: "1 / 3", label: "Retrospective event overlap", note: "Selected V2 covariance policy; 0/1 in April development." },
      { value: "15", label: "Unannotated alert episodes", note: "Retrospective selected-policy burden: 0.16060 per observed unannotated day." },
    ],
    architecture: ["Official UCI ingestion and source audit", "Causal features and training-fitted models", "Frozen calibration, development selection, and retrospective evaluation", "Persisted model/metric and historical demo artifacts", "Eight-section Streamlit application with automated analytical checks"],
    limitations: ["One machine and four reported intervals cannot establish general failure prediction.", "Previously inspected benchmark dates provide retrospective evidence; no external independent validation is available.", "Anomaly scores and calibration-relative health are not failure probabilities or remaining useful life.", "Explanations describe statistical associations, not physical fault causes.", "Maintenance costs are illustrative assumptions; no measured savings or prevented downtime is demonstrated."],
    sources: [
      { label: "Current V2 results", url: `${industrialDocs}/V2_RESULTS.md` },
      { label: "Methodology", url: `${industrialDocs}/V2_METHODOLOGY.md` },
      { label: "Limitations", url: `${industrialDocs}/LIMITATIONS.md` },
      { label: "Original project case study", url: `${industrialDocs}/PORTFOLIO_CASE_STUDY.md` },
      { label: "UCI dataset and attribution", url: "https://archive.ics.uci.edu/dataset/791/metropt+3+dataset" },
    ],
  },
  {
    slug: "enertwin-ai",
    name: "EnerTwin AI",
    card: {
      title: "Industrial Energy Analytics & Operations Optimization",
      description: "Next-day electricity forecasting and uncertainty-aware workload scheduling under explicit operating assumptions.",
      highlights: ["35,040 real energy observations", "Forecasting and robust scheduling"],
      tags: ["Python", "SciPy HiGHS", "Streamlit"],
    },
    glance: {
      problem: "Schedule hypothetical flexible workloads when next-day electricity demand is uncertain.",
      dataset: "UCI Steel Industry Energy Consumption: 35,040 quarter-hour observations from one facility in 2018.",
      methods: "96-step forecasting, residual uncertainty bands, deterministic and finite-scenario robust linear programming.",
      finding: "Forecast MAE is 10.870 kWh per interval. At a 700 kW cap, robust scheduling is feasible on 18 of 92 retrospective days, with no paired cost improvement established.",
      technologies: ["Python", "scikit-learn", "SciPy HiGHS", "Streamlit"],
    },
    title: "Industrial Energy Forecasting, Digital Twin & Operations Optimization",
    summary: "A data-driven energy simulator combining complete 24-hour demand forecasts, empirical uncertainty, and deterministic and robust workload scheduling under explicit assumptions.",
    image: "/images/enertwin.jpg",
    imageAlt: "Actual EnerTwin AI application displaying 24-hour energy forecasts and uncertainty controls",
    tags: ["Python", "Forecasting", "SciPy HiGHS", "Robust optimization", "Streamlit"],
    highlights: ["35,040 real quarter-hour energy observations", "Five models forecasting 96 steps from one origin", "Shared-schedule robust LP with honest feasibility backtests"],
    github: enerTwin,
    live: "https://enertwin-industrial-energy-digital-twin-a2rgv4nwanli6udcl9egvr.streamlit.app/",
    sections: [
      {
        title: "The industrial question",
        paragraphs: ["How can an energy planner schedule additional flexible work when demand forecasts are imperfect? EnerTwin AI joins real whole-facility electricity data with forecasting, uncertainty diagnostics, and a conditional workload simulator. Its digital twin is a data-driven scenario model, not a validated physical plant model."],
      },
      {
        title: "Dataset and information boundaries",
        paragraphs: ["The UCI Steel Industry Energy Consumption dataset provides 35,040 quarter-hour observations from one South Korean steel facility in 2018. A documented sequence correction moves 365 same-date midnight rows to the following interval-end day without changing measured values.", "Data are attributed to Sathishkumar V E, Changsun Shin, and Yongyun Cho (2021), DOI 10.24432/C52G8C, under CC BY 4.0. Future observed load categories, reactive energy, power factors, and CO2 are excluded from forecast inputs. Conflicting source CO2 units prevent treating that column as validated emissions."],
      },
      {
        title: "Complete next-day forecasting",
        paragraphs: ["At each midnight origin, five methods issue all 96 quarter-hour predictions using only completed history and known calendar information. Last-observation, daily seasonal, and weekly seasonal baselines are compared with Ridge regression and Histogram Gradient Boosting.", "Original model selection uses July–August validation, followed by September residual calibration and October–December evaluation. The selected Gradient Boosting model achieves MAE 10.870 and RMSE 19.408 kWh per interval, against weekly seasonal MAE 12.942. V2 preserves those point predictions; new comparisons on the already inspected October–December dates are retrospective."],
      },
      {
        title: "Uncertainty with measured trade-offs",
        paragraphs: ["V2 investigates fixed horizon-wise, fixed six-hour pooled, and rolling six-hour pooled residual bands. Pooled scores use complete-day maximum errors in each six-hour bin; rolling updates use only residual days already completed at the forecast origin.", "The development rule retains fixed horizon-wise bands as default. Their nominal 90% pointwise bands cover 78.70% retrospectively, with mean width 41.63 kWh. Rolling pooled bands are a wider alternative: 97.93% pointwise coverage and 79.04 kWh mean width, but only 61.96% whole-day coverage. The pooled nominal level concerns six-hour scores, not a 90% full-day guarantee.", "Temporal dependence, shift, and reused evaluation data prevent an exact coverage guarantee or a claim of fresh independent validation."],
      },
      {
        title: "Deterministic and finite-scenario robust scheduling",
        paragraphs: ["SciPy HiGHS allocates continuously divisible hypothetical task energy while respecting completion, availability windows, individual/shared capacity, and total-demand caps. Reference and optimized schedules share the same constraints; interval kWh is converted to average kW using 0.25 hours.", "Robust mode freezes one workload allocation across every supplied demand path. Signed earlier residual-day profiles preserve within-day co-movement; an explicit synthetic stress path adds a declared assumption. These paths have no calibrated occurrence probabilities, and feasibility protects only the supplied finite set.", "At a 700 kW cap, robust scheduling is feasible on 18 of 92 retrospective days, versus all 92 for deterministic scheduling. Both policies have zero observed-background violations and identical mean modeled costs of €214.42 on the 18 paired days. At tighter 350/500 kW caps, the robust method issues no schedules. This exposes conservatism, not a measured robust-policy benefit."],
      },
      {
        title: "Modeled decisions, conserved energy",
        paragraphs: ["The preserved illustrative tariff case changes conditional charges from €360 to €332 while conserving 1,819.52 kWh. Timing changes energy charges without reducing total energy; constant-factor emissions remain unchanged.", "All workloads, tariffs, operating windows, capacities, and emissions factors are assumptions. No realized factory financial outcome, energy reduction, or emissions saving is claimed."],
      },
    ],
    results: [
      { value: "35,040", label: "Real energy observations", note: "One facility-year, sampled every 15 minutes." },
      { value: "10.870", label: "Forecast MAE · kWh/interval", note: "Original October–December evaluation; 16.02% below weekly seasonal MAE." },
      { value: "18 / 92", label: "Robust schedules feasible", note: "Retrospective 700 kW case; no cost or violation improvement established on paired days." },
    ],
    architecture: ["Source ingestion, chronology repair, and reproducible data audit", "Frozen-origin forecast features and five fitted models", "Causal residual calibration and demand-scenario provenance", "Deterministic/shared-schedule robust SciPy HiGHS LP", "Frozen-decision backtests and portable deployment artifacts", "Eight-section Streamlit application with mathematical and causality tests"],
    limitations: ["One facility-year cannot establish transfer to other plants or future years.", "V2 comparisons reuse inspected dates and provide no fresh independent evaluation.", "Default bands are undercovered retrospectively; wider alternatives have different score targets and remain imperfect at peaks.", "Historical residual scenarios are illustrative paths without calibrated probabilities; unseen demand can exceed supplied scenarios.", "Hypothetical constraints assume divisible, interruptible work and do not validate steel-process physics.", "Conditional modeled cost differences are not measured industrial savings; conserved energy and fixed-factor emissions do not decrease from timing alone."],
    sources: [
      { label: "Current V2 results", url: `${energyDocs}/V2_RESULTS.md` },
      { label: "Methodology", url: `${energyDocs}/V2_METHODOLOGY.md` },
      { label: "Optimization formulation", url: `${energyDocs}/OPTIMIZATION_MODEL.md` },
      { label: "Limitations", url: `${energyDocs}/LIMITATIONS.md` },
      { label: "Original project case study", url: `${energyDocs}/PORTFOLIO_CASE_STUDY.md` },
      { label: "UCI dataset and attribution", url: "https://archive.ics.uci.edu/dataset/851/steel+industry+energy+consumption" },
    ],
  },
  {
    slug: "creditrisk-ai",
    name: "CreditRisk AI",
    card: {
      title: "Credit Risk Analytics & Model Validation",
      description: "Historical default modeling with probability calibration, statistical validation, and simulated portfolio losses.",
      highlights: ["30,000 historical customer records", "Calibration and bootstrap uncertainty"],
      tags: ["scikit-learn", "Monte Carlo", "Streamlit"],
    },
    glance: {
      problem: "Estimate historical next-month payment default and interpret model reliability and hypothetical portfolio losses.",
      dataset: "UCI Default of Credit Card Clients: 30,000 Taiwanese customer records, with a 6,000-customer test partition.",
      methods: "Logistic regression, gradient boosting, calibration diagnostics, paired bootstrap, and Monte Carlo loss simulation.",
      finding: "Selected boosting ROC-AUC is 0.7804 on the original historical test; retrospective comparisons quantify uncertainty, without prospective banking validation.",
      technologies: ["Python", "pandas", "scikit-learn", "Plotly", "Streamlit"],
    },
    title: "Explainable Credit Risk Modeling & Model Validation",
    category: "Banking · Credit Risk · Financial Analytics",
    seoTitle: "CreditRisk AI | Banking Credit Risk & Model Validation",
    summary: "An explainable historical banking risk analytics platform combining statistical default modeling, probability calibration, model validation, and hypothetical Monte Carlo credit-loss simulation.",
    image: "/images/creditrisk-overview.jpg",
    imageAlt: "Actual CreditRisk AI dashboard showing the historical credit-card cohort, default prevalence, and model-validation workflow",
    tags: ["Python", "scikit-learn", "Credit risk", "Monte Carlo", "Streamlit"],
    highlights: ["30,000 historical customer records", "Paired bootstrap and calibration uncertainty", "Hypothetical dependence-aware portfolio losses"],
    github: creditRisk,
    live: "https://creditrisk-ai-asquvlbgrsfevfur938zrk.streamlit.app/",
    sections: [
      {
        title: "The banking analytics question",
        paragraphs: ["How well do historical repayment patterns support next-month default probability estimates, and how should an analyst interpret their uncertainty? CreditRisk AI connects interpretable baselines, nonlinear models, probability diagnostics, and hypothetical loss scenarios in one reviewable platform.", "The work demonstrates methods relevant to quantitative risk analysis using public historical data. It provides analytical evidence and explicit limitations rather than real-customer lending decisions."],
      },
      {
        title: "Historical data and a precisely defined outcome",
        paragraphs: ["The UCI Default of Credit Card Clients dataset contains 30,000 Taiwanese customer records with April–September 2005 repayment history, 23 predictors, and 6,636 next-month payment default events: an observed rate of 22.12%. Monetary source values are in New Taiwan dollars (NTD).", "Attribution: Yeh, I. (2009), UCI Machine Learning Repository, DOI 10.24432/C55S3H, CC BY 4.0. Identifiers are excluded from modeling and public outputs; undocumented source codes remain explicitly labeled. This next-month outcome is different from a regulatory one-year default probability."],
      },
      {
        title: "Statistical baselines and controlled model development",
        paragraphs: ["Unpenalized logistic regression supplies an interpretable benchmark. L1 and L2 regularization control coefficient complexity, while histogram gradient boosting tests nonlinear predictive relationships. Training-only preprocessing and three-fold cross-validation tune limited candidate grids.", "A frozen, seed-42 stratified customer split separates training (15,000), validation (4,500), calibration (4,500), and test (6,000). Validation selects features and the model using probability scores and a documented simplicity preference. The chosen boosting model uses 150 iterations, learning rate 0.05, seven leaves, and L2 regularization 10.", "The calibration partition separately compares no mapping, sigmoid, and isotonic calibration using fit/selection halves. No additional recalibration wins that comparison, so the original predicted probabilities are retained. Test outcomes select neither the model nor its calibration."],
      },
      {
        title: "Preserved historical model results",
        paragraphs: ["These Version 1 results describe the original 6,000-customer random holdout after development choices were frozen. ROC-AUC measures discrimination rather than classification accuracy; average precision summarizes the precision–recall ranking. Lower Brier score and log loss indicate better probability scores.", "Boosting was selected using validation evidence before the original test audit. Version 2 preserves these fitted-model results. This historical random holdout provides no prospective, external, or out-of-time banking validation."],
        table: {
          caption: "Original V1 historical test · 6,000 customers. Average precision is not trapezoidal PR area.",
          columns: ["Model", "ROC-AUC", "Average precision", "Brier score ↓", "Log loss ↓"],
          rows: [
            ["Logistic regression", "0.7675", "0.5314", "0.13785", "0.43909"],
            ["L2 logistic regression", "0.7673", "0.5346", "0.13742", "0.43805"],
            ["L1 logistic regression", "0.7679", "0.5334", "0.13747", "0.43821"],
            ["Histogram gradient boosting", "0.7804", "0.5549", "0.13499", "0.42919"],
          ],
        },
      },
      {
        title: "Discrimination is different from calibration",
        paragraphs: ["Discrimination asks whether people who default tend to receive higher scores. Calibration asks whether predicted probabilities agree with observed event frequencies. A model can rank well while giving unreliable probabilities.", "The selected model's joint calibration intercept is −0.0141 and slope is 0.9845. Version 2 uses 1,000 ordinary customer bootstrap replicates, allowing event prevalence to vary; the approximate slope interval is [0.9240, 1.0459]. These conditional overall diagnostics do not establish exact or subgroup calibration, and the original no-additional-calibration decision remains unchanged."],
        visual: {
          src: "/images/creditrisk-calibration.jpg",
          alt: "Actual CreditRisk AI probability calibration screen with reliability diagnostics and the selected no-additional-calibration method",
          caption: "Authentic application screenshot: historical reliability diagnostics. The independently selected method applies no additional recalibration; V2 adds retrospective uncertainty around the same predictions.",
        },
      },
      {
        title: "Retrospective paired comparisons and uncertainty",
        paragraphs: ["Version 2 resamples the same stratified customer indices for both fitted models in each of 1,000 paired bootstrap replicates. The differences below are boosting minus L2 logistic regression. Positive ROC-AUC and negative probability-score differences favor boosting on this historical sample.", "The V1 test had already been inspected when V2 was developed. These are retrospective, pointwise 95% percentile intervals conditional on frozen models and observed class counts, with no multiplicity adjustment. They omit training and model-selection uncertainty and do not guarantee superiority in a new banking population. The KS difference interval includes zero, so the analysis does not distinguish every discrimination metric."],
        table: {
          caption: "Retrospective boosting minus L2 · same 6,000 historical customers · 1,000 paired bootstrap replicates.",
          columns: ["Metric", "Difference", "95% interval"],
          rows: [
            ["ROC-AUC", "+0.013040", "[0.006656, 0.019037]"],
            ["Brier score", "−0.002436", "[−0.003512, −0.001375]"],
            ["Log loss", "−0.008860", "[−0.012153, −0.005617]"],
            ["KS", "+0.008589", "[−0.002694, 0.019102]"],
          ],
        },
        visual: {
          src: "/images/creditrisk-paired-comparison.jpg",
          alt: "Actual CreditRisk AI V2 paired model-comparison screen with bootstrap differences and conditional intervals",
          caption: "Authentic V2 application screenshot: paired bootstrap model comparison. All additional original-test analyses are retrospective, with frozen model choices.",
        },
      },
      {
        title: "Explanations, subgroup diagnostics, and stability",
        paragraphs: ["Logistic coefficients and odds ratios explain their own transformed model scale. Boosting permutation importance on validation ranks maximum positive repayment delay and September repayment status strongly. Correlated predictors limit attribution: these are predictive associations, not causal effects.", "Subgroup diagnostics report counts, event denominators, uncertainty, and availability rather than treating sparse groups as precise evidence. Historical disparities alone do not establish discrimination, and metric parity does not certify fairness.", "A separate development-only experiment refits L2 logistic regression on 100 training resamples with fixed category references and evaluates the existing validation observations. This measures training sensitivity, without creating new validation data or estimating the selected boosting model's refit uncertainty."],
      },
      {
        title: "Hypothetical Monte Carlo credit-loss simulation",
        paragraphs: ["Version 2 constructs 1,000 synthetic accounts from an anonymous, rounded probability histogram and simulates 5,000 portfolios. Baseline exposure at default (EAD) is assumed to be 100,000 NTD per account; loss given default (LGD) is assumed to be 45%. These are scenario inputs rather than measured exposures or recoveries.", "Independent defaults are compared with a Gaussian common-factor scenario using assumed latent correlation 0.15. Identical marginal probabilities, EAD, and LGD imply the same analytical expected loss: 9,933,705 NTD. Dependence increases modeled tail loss under these assumptions; small differences between simulated means reflect Monte Carlo sampling.", "VaR95 is the empirical 95th loss percentile. ES95 averages the worst 5% of simulated loss probability mass, accounting for discreteness and ties. Finite simulation and rounded portfolio probabilities introduce approximation; these values are simulated losses rather than observed bank losses or regulatory capital."],
        table: {
          caption: "Hypothetical baseline · 1,000 synthetic accounts · 5,000 simulated portfolios · amounts in million NTD.",
          columns: ["Default assumption", "Analytical expected loss", "VaR95", "ES95"],
          rows: [
            ["Independent · ρ = 0", "9.9337", "10.8000", "11.0160"],
            ["Common factor · assumed ρ = 0.15", "9.9337", "17.6850", "20.1152"],
          ],
        },
        visual: {
          src: "/images/creditrisk-risk-simulation.jpg",
          alt: "Actual CreditRisk AI V2 loss-simulation dashboard comparing independent and assumed common-factor portfolio losses",
          caption: "Authentic V2 application screenshot: hypothetical Monte Carlo portfolio losses. EAD, LGD, stress, and latent dependence are assumptions; expected loss is unchanged when marginal loss inputs stay fixed.",
        },
      },
      {
        title: "Illustrative governance with evidence and follow-up",
        paragraphs: ["Ten educational criteria connect frozen diagnostics, explicitly assumed tolerances, review status, and follow-up. A value within an illustrative tolerance is not model approval. For example, changing the assumed ROC-AUC floor from 0.75 to 0.80 flags the same historical 0.7804 estimate for review without changing any model or prediction.", "The appropriate next steps require governed temporal or external cohorts, a lender-specific outcome definition, measured exposures and recoveries, and institutional review. The project demonstrates transparent model validation practices without claiming official bank acceptance criteria or regulatory compliance."],
      },
      {
        title: "An auditable analytical application",
        paragraphs: ["Eight Streamlit sections connect cohort exploration, model evidence, validation, calibration, explanations, hypothetical credit-loss scenarios, and governance. Lightweight aggregate artifacts serve the dashboard without downloading raw customer data or fitting models at startup; the app accepts no real borrower records.", "Python, pandas, NumPy, SciPy, scikit-learn, Plotly, and Streamlit support the pipeline and interface. Versioned artifacts, source/split hashes, reproducible seeds, pytest checks, and Ruff preserve the distinction between historical evidence, retrospective inference, and hypothetical simulation."],
      },
    ],
    results: [
      { value: "30,000", label: "Historical customer records", note: "Taiwan 2005; 6,636 next-month payment defaults (22.12%)." },
      { value: "0.7804", label: "Original boosting ROC-AUC", note: "Historical 6,000-customer random holdout; not classification accuracy." },
      { value: "11.02 → 20.12m", label: "Hypothetical ES95 · NTD", note: "Independent to assumed common-factor defaults; analytical expected loss stays 9.93m NTD." },
    ],
    architecture: ["UCI source audit and identifier-safe feature pipeline", "Training-only preprocessing/CV and frozen development selection", "Independent calibration assessment and original historical test audit", "Retrospective paired bootstrap, calibration uncertainty, and subgroup diagnostics", "Development-only logistic resampling and hypothetical Monte Carlo portfolio losses", "Versioned aggregate evidence and eight-section Streamlit/Plotly dashboard"],
    limitations: ["Historical Taiwan 2005 records do not validate present-day Finnish or European borrowers; no genuine out-of-time or external cohort is available.", "The outcome is next-month payment default, not a regulatory one-year probability of default.", "Every additional V2 analysis of the inspected V1 test is retrospective. Conditional bootstrap intervals omit training/selection uncertainty and rely on unproven customer independence.", "Predictive explanations are not causal; sparse subgroup evidence and exploratory multiple comparisons limit responsible-use conclusions.", "Synthetic accounts, EAD, LGD, latent dependence, and stress are assumptions. Simulated VaR/ES are not observed losses, regulatory capital, or IFRS 9 provisioning.", "Educational governance tolerances do not approve a model. The application makes no real-customer lending decisions and claims no bank endorsement or regulatory compliance."],
    sources: [
      { label: "Verified V2 results", url: `${creditDocs}/V2_RESULTS.md` },
      { label: "Paired model comparison", url: `${creditDocs}/V2_MODEL_COMPARISON.md` },
      { label: "Calibration uncertainty", url: `${creditDocs}/V2_CALIBRATION_UNCERTAINTY.md` },
      { label: "Hypothetical risk simulation", url: `${creditDocs}/V2_RISK_SIMULATION.md` },
      { label: "Illustrative model governance", url: `${creditDocs}/V2_MODEL_GOVERNANCE.md` },
      { label: "Model card and intended use", url: `${creditDocs}/MODEL_CARD.md` },
      { label: "Limitations", url: `${creditDocs}/LIMITATIONS.md` },
      { label: "Original project case study", url: `${creditDocs}/PORTFOLIO_CASE_STUDY.md` },
      { label: "UCI dataset and attribution", url: "https://doi.org/10.24432/C55S3H" },
    ],
  },
  {
    slug: "actuarylab-ai",
    name: "ActuaryLab AI",
    card: {
      title: "Insurance Pricing & Portfolio Risk Analytics",
      description: "Exposure-aware claims modeling, pure-premium estimation, and hypothetical portfolio loss simulation.",
      highlights: ["668,896 reconciled historical policies", "15.49% aggregate holdout underprediction"],
      tags: ["GLM & Tweedie", "Monte Carlo", "Streamlit"],
    },
    glance: {
      problem: "Model historical motor claims cost and explore sensitivity of hypothetical premiums and portfolio losses.",
      dataset: "OpenML freMTPL2 frequency and severity: 668,896 reconciled French motor policies from 678,013 source policies.",
      methods: "Exposure-aware Poisson, Gamma severity, Tweedie comparisons, policy bootstrap, and Monte Carlo simulation.",
      finding: "Selected two-part model underpredicts aggregate holdout cost by 15.49%; hypothetical pricing and tails depend on declared assumptions.",
      technologies: ["Python", "pandas", "scikit-learn", "SciPy", "Plotly", "Streamlit"],
    },
    title: "Insurance Pricing, Claims Modeling & Portfolio Risk Platform",
    category: "Insurance Analytics · Actuarial Statistics · Quantitative Risk",
    seoTitle: "ActuaryLab AI | Insurance Pricing & Portfolio Risk",
    summary: "An actuarial analytics platform combining exposure-aware claim frequency, Gamma severity regression, Tweedie pure-premium estimation, and Monte Carlo portfolio risk simulation using historical motor insurance data.",
    image: "/images/actuarylab-overview.jpg",
    imageAlt: "Actual ActuaryLab AI insurance overview showing the reconciled historical policy cohort, exposure-years, positive payments, and claims modeling workflow",
    tags: ["Python", "Actuarial modeling", "GLM & Tweedie", "Monte Carlo", "Streamlit"],
    highlights: ["668,896 reconciled historical policies", "Exposure-aware frequency, severity, and pure premium", "Transparent holdout weakness and hypothetical tail risk"],
    github: actuaryLab,
    live: "https://actuarylab-ai-insurance-pricing-risk-hr7wfi9w5xtdycwvvyjuxp.streamlit.app/",
    sections: [
      {
        title: "From claim occurrence to portfolio risk",
        paragraphs: ["Insurance pricing connects how often payments occur, how large they may be, and how much coverage a policy provides. ActuaryLab AI investigates those components separately, then brings them together as expected cost per exposure-year, hypothetical premiums, and simulated aggregate loss.", "The project demonstrates insurance analytics using public historical French motor third-party liability data. It helps explain model evidence and assumption sensitivity; its synthetic pricing examples are not commercial insurance quotes."],
      },
      {
        title: "Historical sources and the reconciled population",
        paragraphs: ["The OpenML freMTPL2freq (41214) and freMTPL2sev (41215) datasets originate from CASdatasets, attributed to C. Dutang and A. Charpentier (2018). The downloaded frequency source contains 678,013 policies, while the severity source contains 26,639 payment rows. Those original source populations are different from the primary economic modeling cohort.", "After reconciliation, the primary cohort contains 668,896 policies, 353,893.168 exposure-years, and 26,443 positive payments totaling 59,908,673.17 source monetary units (SMU). These are historical recorded amounts without currency conversion or inflation adjustment. The public application distributes aggregate summaries and synthetic profiles rather than raw policy records."],
      },
      {
        title: "Reconciliation before modeling",
        paragraphs: ["A policy-level audit identifies 195 unmatched payment rows, 255 exact repeated payment rows, and 9,117 policies with inconsistent declared claim counts. Repeated equal payments remain because no unique claim identifier can establish whether they are accidental duplicates. Payments are aggregated once per policy before a validated one-to-one join, preserving exposure denominators.", "The primary analysis excludes unresolved count/payment histories instead of interpreting unknown payment costs as zero. Ordinary zero-claim policies remain valid zeros. This does not recover missing claims: exclusion changes the population and may introduce selection bias. Large payments and exposures above one year remain uncapped in the primary analysis."],
      },
      {
        title: "Exposure-aware statistical design",
        paragraphs: ["A deterministic seed-42 policy hash assigns 401,433 policies to training, 133,582 to validation, and 133,881 to final holdout. Every payment inherits its parent policy's split, preventing payment rows from the same policy entering different partitions. Transformations are fitted on training only; validation selects models with no post-selection refit or test-based reselection.", "Frequency is the expected number of strictly positive linked payments per exposure-year, compatible with the positive-payment severity target. Annual pure premium = expected annual frequency × expected positive severity. For policy exposure e, expected policy claims cost = e × predicted annual frequency × predicted severity. Annualized pure premium and contract-period cost therefore have different units.", "The random historical holdout is internal retrospective evidence. The released fields do not support a reliable out-of-time assessment, and policy-ID separation cannot establish independence between unidentifiable repeat customers or renewals."],
      },
      {
        title: "Frequency, severity, and pure-premium models",
        paragraphs: ["Poisson log-link GLMs and regularized alternatives model annual positive-payment frequency using exposure weights, equivalent in the unpenalized objective to a count model with fixed log-exposure offset. Poisson histogram gradient boosting tests a nonlinear conditional mean. Dispersion and zero-count diagnostics investigate the Poisson assumption; a negative-binomial development diagnostic does not beat the selected boosting candidate.", "Gamma log-link regression models individual strictly positive payment severity, with all primary large losses retained. A training-only capped-payment refit is reported separately: improving a capped target does not establish better full-cost prediction.", "The two-part model multiplies compatible frequency and severity estimates. Direct Tweedie log-link regressions supply an alternative annual pure-premium model with fitted powers 1.3, 1.5, and 1.7. All premium candidates are compared at one common Tweedie evaluation power of 1.5, rather than mixing scoring scales."],
        visual: {
          src: "/images/actuarylab-frequency.jpg",
          alt: "Actual ActuaryLab AI claim-frequency screen with exposure-aware Poisson and gradient boosting comparisons",
          caption: "Authentic application screenshot: annual positive-payment frequency modeling. Exposure-adjusted scores compare conditional mean predictions; they do not certify a Poisson loss process.",
        },
      },
      {
        title: "Actual holdout evidence, separated by target",
        paragraphs: ["Lower deviance is better within the same prediction target and scoring convention. Frequency, severity, and pure-premium deviances have different scales and must not be compared across targets. The selected models were chosen using validation before the final holdout audit.", "The selected Poisson gradient boosting frequency model improves the historical held-out exposure-weighted Poisson score relative to the unpenalized GLM. Gamma severity uses alpha 0.1; the best direct Tweedie candidate has fitted power 1.7 and alpha 0.1. Machine learning is not claimed to be best for every component."],
        table: {
          caption: "Frozen-model historical holdout · 133,881 policies and 5,238 positive payments. Premium scores share evaluation power 1.5.",
          columns: ["Prediction target", "Candidate", "Holdout deviance ↓"],
          rows: [
            ["Annual payment frequency · Poisson", "Poisson GLM", "0.461383"],
            ["Annual payment frequency · Poisson", "Poisson gradient boosting · selected", "0.449373"],
            ["Positive payment severity · Gamma", "Gamma GLM · selected", "2.025686"],
            ["Annual pure premium · Tweedie p = 1.5", "Two-part frequency × severity · selected", "80.463183"],
            ["Annual pure premium · Tweedie p = 1.5", "Direct Tweedie · fitted p = 1.7", "86.392864"],
          ],
        },
      },
      {
        title: "A visible calibration weakness: 15.49% underprediction",
        paragraphs: ["The selected two-part model predicts 11,389,868.69 SMU in aggregate holdout claims against 13,477,614.76 SMU observed: 15.49% underprediction. Although it achieved the strongest selected pure-premium validation score, that comparison does not guarantee accurate aggregate pricing.", "The holdout observed-to-expected cost ratio is 1.1833. Heavy payments create substantial uncertainty: payments above the training 99th percentile contribute 35.23% of training paid cost. This weakness is preserved as a central finding rather than hidden behind a better model-comparison score."],
      },
      {
        title: "Paired comparisons and conditional uncertainty",
        paragraphs: ["The analysis uses 250 ordinary policy-cluster bootstrap resamples with paired policy indices for model comparisons. A policy's exposure, counts, and payments stay together. The selected boosting-minus-Poisson-GLM frequency deviance difference is −0.01201, with pointwise 95% percentile interval [−0.01495, −0.00936]. This supports a historical score difference under the specified resampling procedure.", "These intervals condition on frozen fitted models and the observed historical sample; they omit full training and selection uncertainty and do not guarantee future superiority. The observed holdout pure-premium interval is broad: [125.10, 316.69] SMU per exposure-year. The selected premium observed-to-expected interval [0.7809, 1.9784] illustrates how heavy tails limit precise calibration conclusions."],
        table: {
          caption: "Pointwise 95% policy-bootstrap intervals · 250 resamples · fixed fitted models. Differences use paired policies.",
          columns: ["Diagnostic", "95% interval", "Interpretation"],
          rows: [
            ["Boosting minus Poisson GLM · frequency deviance", "[−0.01495, −0.00936]", "Negative difference favors boosting on this historical target."],
            ["Observed holdout pure premium · SMU/exposure-year", "[125.10, 316.69]", "Descriptive cost uncertainty; not an individual prediction interval."],
            ["Selected premium · observed / expected", "[0.7809, 1.9784]", "Wide conditional interval does not establish future calibration."],
          ],
        },
      },
      {
        title: "Hypothetical pricing with explicit assumptions",
        paragraphs: ["Synthetic profiles separate expected claims cost from an assumed charged premium. The annual illustration is (pure premium × (1 + risk loading) + fixed annual cost) / (1 − expense share − profit share). Expense and profit are shares of final premium; exposure scales annual amounts into contract-period amounts.", "The baseline assumes expense share 20%, profit share 5%, risk loading 5%, and zero fixed cost. For 1,000 one-year synthetic policies, assumed premium is 367,856.79 SMU. Holding that denominator fixed, simultaneous +20% frequency and severity multiply expected cost by 1.44 and increase the hypothetical expected loss ratio from 71.43% to 102.86%. Commercial earned premiums and expenses are absent, so this is an assumption-based adequacy scenario rather than measured profitability."],
        visual: {
          src: "/images/actuarylab-pricing.jpg",
          alt: "Actual ActuaryLab AI pure-premium screen comparing two-part and direct Tweedie historical holdout model results",
          caption: "Authentic application screenshot: two-part and direct Tweedie pure-premium evidence. Pricing examples elsewhere in the app use hypothetical loadings and are not insurance offers.",
        },
      },
      {
        title: "Monte Carlo portfolio losses and stress scenarios",
        paragraphs: ["The baseline contains 1,000 synthetic one-year policies: 125 of each of eight model-derived profiles. A seeded simulation generates 10,000 portfolios using Poisson counts and assumed Gamma severities; alternatives investigate frequency, severity, portfolio composition, lognormal tails, and a mean-one shared frequency shock.", "The baseline analytical expected loss is 262,754.85 SMU; the simulated mean is 263,178.44 SMU, with mean Monte Carlo standard error 1,346.05 SMU. That numerical agreement concerns the assumed simulation model, not empirical tail validation. The simulator also reports loss standard deviation and illustrative loss ratios; future process variability is distinct from error in the simulated mean."],
        table: {
          caption: "Hypothetical model-based simulations · 1,000 synthetic policies · 10,000 portfolios · all loss amounts in SMU.",
          columns: ["Assumed scenario", "Analytical expected loss", "VaR95", "ES95"],
          rows: [
            ["Baseline · independent Gamma", "262,754.85", "512,611.75", "611,360.58"],
            ["Frequency +20%", "315,305.82", "581,382.03", "681,867.61"],
            ["Severity +20%", "315,305.82", "615,134.10", "733,632.70"],
            ["Combined +20% frequency and severity", "378,366.98", "697,658.44", "818,241.13"],
            ["Alternative lognormal · same means", "262,754.85", "341,976.14", "367,810.71"],
            ["Shared frequency shock · mean preserved", "262,754.85", "575,154.90", "702,798.17"],
            ["Portfolio mix · younger profile weight 50%", "307,195.98", "583,399.50", "688,858.81"],
          ],
        },
        visual: {
          src: "/images/actuarylab-risk-simulation.jpg",
          alt: "Actual ActuaryLab AI synthetic portfolio risk simulator comparing baseline losses and hypothetical frequency, severity, tail, and shared-shock scenarios",
          caption: "Authentic application screenshot: assumed aggregate loss scenarios. These are simulated process losses, not observed insurer financial outcomes or regulatory capital estimates.",
        },
      },
      {
        title: "Tail interpretation depends on the assumed loss law",
        paragraphs: ["VaR95 is the inverse empirical 95th loss percentile. ES95 averages exactly the worst 5% of simulated probability mass, including fractional boundary mass where needed. Finite Monte Carlo samples leave uncertainty in both, particularly at the reported 99% level with only 100 draws in the upper tail.", "Gamma and lognormal alternatives preserve conditional mean severity and analytical expected loss, yet their ES95 estimates differ: 611,360.58 versus 367,810.71 SMU. Different training-derived dispersion specifications produce this contrast; a lower simulated tail is not evidence of greater accuracy. A mean-preserving shared frequency shock instead raises ES95 to 702,798.17 SMU while expected loss stays fixed. These are assumption-sensitivity findings rather than Solvency II capital estimates."],
      },
      {
        title: "Explainability, responsible pricing, and governance",
        paragraphs: ["GLM rate relativities, feature diagnostics, and frequency × severity decomposition make model contributions reviewable. Exposure-adjusted group diagnostics show policy counts, payment counts, exposure, and sparse-group cautions. Predictive associations do not establish causal effects, and sparse ratios or aggregate calibration cannot certify fair subgroup pricing.", "Age and geographic variables may face legal or ethical pricing restrictions; predictive performance does not establish permission to use them. Historical French payment records do not validate contemporary Finnish insurance pricing. The project has no insurer sponsor or endorsement, makes no claim of professional actuarial credentials, and is not a certified commercial pricing model. Operational use would require contemporary independent data and actuarial, legal, and governance review."],
      },
      {
        title: "A reproducible analytical application",
        paragraphs: ["Eight Streamlit sections connect insurance overview, portfolio exploration, frequency, severity, pure premium, model validation, risk simulation, and governance. Guided cases connect the statistical evidence with interpretation. Compact aggregate JSON serves the application without raw-data downloads or model training at startup; bounded, cached simulations keep interactive experiments manageable.", "Python, pandas, NumPy, SciPy, scikit-learn, Plotly, and Streamlit support the pipeline and interface. Source hashes, a frozen evaluation protocol, versioned computed artifacts, pytest checks, and Ruff make the result reviewable. Internal checks and review perspectives are software and analytical evidence, not independent external actuarial validation."],
      },
    ],
    results: [
      { value: "668,896", label: "Reconciled historical policies", note: "From 678,013 source policies; unresolved payment histories excluded, with selection-bias risk." },
      { value: "15.49%", label: "Aggregate holdout underprediction", note: "11.39m SMU predicted against 13.48m observed; selected two-part model." },
      { value: "71.43 → 102.86%", label: "Hypothetical expected loss ratio", note: "Baseline to combined +20% frequency/severity; assumed premium held fixed." },
    ],
    architecture: ["Versioned OpenML ingestion and policy/payment reconciliation audit", "Policy-level splitting, claim inheritance, and training-only transformations", "Exposure-weighted Poisson, Gamma severity, and common-score Tweedie comparisons", "Frozen-model holdout calibration, paired policy bootstrap, and tail diagnostics", "Synthetic loaded pricing and bounded compound-loss Monte Carlo scenarios", "Integrity-checked aggregate artifacts and eight-section Streamlit/Plotly application"],
    limitations: ["Historical French MTPL records and payment conventions do not establish contemporary Finnish or Nordic pricing validity; no reliable out-of-time or external cohort is available.", "The 668,896-policy reconciled cohort differs from the 678,013-policy source. Exclusion of 9,117 unresolved payment histories may introduce selection bias and cannot recover missing costs.", "The selected two-part model underpredicts aggregate holdout claims by 15.49%. Better deviance does not establish accurate aggregate pricing or future profitability.", "Conditional policy-bootstrap intervals omit full training and selection uncertainty; sparse groups, unidentifiable repeat policyholders, and heavy payments limit inference.", "Hypothetical premiums, tail distributions, composition, and shared shocks are assumptions. Simulated VaR and Expected Shortfall are not observed company losses, catastrophe validation, or Solvency II capital.", "Coverage, inflation, reliable development histories, actual commercial premiums, and expenses are unavailable. Associations do not establish causality, lawful rating factors, or fair pricing.", "This educational project claims no insurer partnership, operational tariff approval, professional actuarial certification, or independent external validation."],
    sources: [
      { label: "Verified computed results", url: `${actuaryLab}/blob/${actuaryRevision}/reports/results.json` },
      { label: "Data provenance and attribution", url: `${actuaryDocs}/DATA_CARD.md` },
      { label: "Policy/payment reconciliation", url: `${actuaryDocs}/DATA_RECONCILIATION.md` },
      { label: "Frozen methodology", url: `${actuaryDocs}/METHODOLOGY.md` },
      { label: "Model validation and scoring", url: `${actuaryDocs}/MODEL_VALIDATION.md` },
      { label: "Conditional statistical uncertainty", url: `${actuaryDocs}/STATISTICAL_UNCERTAINTY.md` },
      { label: "Hypothetical pricing", url: `${actuaryDocs}/PRICING_SCENARIOS.md` },
      { label: "Risk simulation assumptions", url: `${actuaryDocs}/RISK_SIMULATION.md` },
      { label: "Responsible pricing and model card", url: `${actuaryDocs}/MODEL_CARD.md` },
      { label: "Project limitations", url: `${actuaryDocs}/LIMITATIONS.md` },
      { label: "OpenML frequency dataset · 41214", url: "https://www.openml.org/d/41214" },
      { label: "OpenML severity dataset · 41215", url: "https://www.openml.org/d/41215" },
    ],
  },
  {
    slug: "survivalcare",
    name: "SurvivalCare",
    title: "Clinical Survival Analysis & Prognostic Modeling",
    category: "Healthcare · Clinical research · Biostatistics",
    seoTitle: "SurvivalCare — Clinical Survival Analysis & Prognostic Modeling",
    summary: "Historical breast cancer survival analysis in R, combining Kaplan–Meier estimation, Cox regression, assumption diagnostics, and reproducible confidence-interval simulations, with Shiny and Streamlit applications.",
    card: {
      title: "Clinical Survival Analysis & Prognostic Modeling",
      description: "Historical breast cancer survival analysis with Kaplan–Meier estimation, Cox regression, and reproducible uncertainty simulations.",
      highlights: ["686 historical patient records", "Survival estimation and Cox diagnostics"],
      tags: ["R", "Survival Analysis", "Streamlit"],
    },
    glance: {
      problem: "Estimate recurrence-free survival and investigate prognostic factors when clinical follow-up is incomplete.",
      dataset: "survival::gbsg: 686 complete-prognostic records from a historical German node-positive breast cancer study; 299 recurrence/death events and 387 censored observations.",
      methods: "Kaplan–Meier, Greenwood variance, normal and log-log intervals, log-rank tests, explanatory Cox regression, proportional hazards diagnostics, and Monte Carlo simulation.",
      finding: "At 1,095 days, estimated recurrence-free survival is 0.6426 (log-log 95% CI 0.6033–0.6791). The global proportional hazards test is flagged, limiting constant hazard-ratio interpretation.",
      technologies: ["R", "survival", "ggplot2", "Shiny", "bslib", "renv", "Python", "Streamlit"],
    },
    image: "/images/survivalcare-20261203.webp",
    imageAlt: "Authentic SurvivalCare R Shiny survival explorer showing the Kaplan–Meier recurrence-free survival curve, censoring marks, 95% confidence limits and analysis controls",
    tags: ["R", "Survival analysis", "Cox regression", "Monte Carlo", "Shiny", "Streamlit"],
    highlights: ["686 historical patients with audited follow-up", "Survival estimates with explicit censoring and uncertainty", "Cox diagnostics and reproducible interval reliability experiments"],
    github: survivalCare,
    live: "https://survivalcare-priynka-roy.streamlit.app/",
    sections: [
      {
        title: "The clinical research question",
        paragraphs: ["How can clinical researchers estimate recurrence-free survival and investigate prognostic factors when follow-up is incomplete? SurvivalCare connects real historical clinical data with statistical inference, assumption checks, and interactive explanation. It is an educational biostatistics project, not a clinical decision-support system or a validated patient-specific prediction tool.", "The work extends University of Turku statistics coursework on Kaplan–Meier estimation, Greenwood variance, and exponential simulations. The clinical data analysis, explanatory Cox model, diagnostics, and applications extend that foundation."],
      },
      {
        title: "Historical cohort and the endpoint",
        paragraphs: ["The survival package's gbsg dataset retains 686 of 720 participants with complete prognostic information from a 1984–1989 German study of node-positive breast cancer. Upstream complete-record selection can affect representativeness. The project audit found no missing values or duplicate patient identifiers and made no additional exclusions.", "The endpoint is time to first recurrence or death, otherwise last follow-up. It is neither overall survival nor recurrence alone. There are 299 observed recurrence/death events and 387 censored observations. Censoring means no recorded event by the last observed follow-up; it is not evidence that the event can never occur. Median observed event/censoring time is 1,084 days, not median survival."],
      },
      {
        title: "Survival estimation with uncertainty",
        paragraphs: ["Kaplan–Meier estimates combine observed event times with the changing number at risk. Greenwood variance supports direct-normal and log-log 95% confidence intervals. The analysis shows censoring marks, risk counts, and predefined hormonal-therapy, menopausal-status, and grade comparisons with exploratory log-rank tests.", "Independent, non-informative censoring is an interpretation assumption, not something established from observed follow-up alone. Normal intervals remain untruncated; undefined boundary calculations and evaluation beyond observed support stay explicit. A large log-rank p-value does not establish equality, and these multiple exploratory comparisons do not establish treatment effects."],
        table: {
          caption: "Overall recurrence-free survival · R analysis · log-log 95% confidence intervals",
          columns: ["Follow-up", "Kaplan–Meier estimate", "95% interval", "At risk"],
          rows: [
            ["365 days", "0.9156", "0.8917–0.9344", "602"],
            ["1,095 days", "0.6426", "0.6033–0.6791", "333"],
            ["1,825 days", "0.4916", "0.4458–0.5358", "123"],
          ],
        },
      },
      {
        title: "An explanatory Cox model",
        paragraphs: ["The prespecified model includes age per 10 years, tumor size per 10 mm, grade II/III versus grade I, log₂(nodes + 1), and hormonal therapy versus none. Efron handling addresses tied event times. A one-unit increase in log₂(nodes + 1) doubles nodes + 1; it does not simply double the untransformed node count.", "Hazard ratios describe modeled conditional instantaneous event hazards, not recurrence probabilities or risk ratios. The reported estimates are adjusted associations, not causal treatment effects. Their interpretation depends on functional-form and proportional hazards assumptions."],
        table: {
          caption: "Selected adjusted Cox associations · constant hazard ratios have limited interpretation because non-proportional hazards is flagged",
          columns: ["Contrast", "Hazard ratio", "95% interval"],
          rows: [
            ["Grade III versus Grade I", "2.624", "1.568–4.393"],
            ["Doubling nodes + 1", "1.561", "1.395–1.748"],
            ["Hormonal therapy versus none", "0.686", "0.533–0.882"],
          ],
        },
      },
      {
        title: "Diagnostics change the interpretation",
        paragraphs: ["The global proportional hazards diagnostic is flagged (p = 0.00215); age and grade also show evidence of non-proportional hazards. Constant hazard ratios therefore cannot be treated as stable effects throughout follow-up. Scaled Schoenfeld residual plots and tests make this limitation visible.", "A grade-stratified sensitivity analysis allows separate baseline hazards by grade, but still flags age non-proportionality (p = 0.00715). It does not repair every model assumption. Aggregate influence summaries report stability diagnostics without exposing patient records. No externally validated individual prognosis is claimed."],
      },
      {
        title: "A Monte Carlo reliability study",
        paragraphs: ["The new R baseline uses 2,000 replicates, n = 100, independent exponential event and censoring rates 0.1 and 0.05, evaluation time 5 in simulation units, seed 20261101, and nominal 95% confidence. Simulation time units are distinct from clinical days.", "All baseline intervals were defined and supported. Fourteen further scenarios vary sample size, follow-up time, and censoring intensity. Defined-interval coverage, success across all replicates, unsupported follow-up, and Monte Carlo standard errors are reported separately. These results assess interval reliability under specified data-generating assumptions; they do not establish universal superiority.", "The baseline values below come from the current implementation. Original coursework coverage figures are historical results from a different run, not the current project estimates. The Streamlit lab uses NumPy's random generator; the same numeric seed does not reproduce the R draws."],
        table: {
          caption: "Current R baseline · 2,000 replicates · nominal coverage 95%",
          columns: ["Interval method", "Empirical coverage", "Monte Carlo SE", "Mean width"],
          rows: [
            ["Direct normal", "0.9480", "0.00496", "0.2039"],
            ["Log-log", "0.9585", "0.00446", "0.2030"],
          ],
        },
      },
      {
        title: "R analysis, Shiny application, public companion",
        paragraphs: ["R is the primary analytical language. survival, ggplot2, Shiny, bslib, and renv support the statistical pipeline, six-section original application, and reproducible environment. The original interface connects clinical overview, survival exploration, prognostic factors, model diagnostics, statistical reliability, and methods.", "The public Python Streamlit companion serves the R-generated aggregate clinical results and survival curves, with Plotly views and a bounded interactive NumPy simulation. It is a separate implementation, not a deployment of Shiny inside Streamlit. The live-app links open this companion. No patient uploads, identifiers, or raw clinical records are served."],
        visual: {
          src: "/images/survivalcare-analysis-20261203.webp",
          alt: "Authentic SurvivalCare R Shiny survival explorer showing a Kaplan–Meier curve with confidence bands and censoring marks",
          caption: "Original R Shiny survival explorer. The public Streamlit companion is a separate interface to the R-generated aggregate evidence.",
        },
      },
    ],
    results: [
      { value: "686", label: "Historical patient records", note: "299 recurrence/death events; 387 censored observations. Upstream complete-record cohort." },
      { value: "0.6426", label: "Survival estimate at 1,095 days", note: "Recurrence-free survival; log-log 95% CI 0.6033–0.6791; 333 at risk." },
      { value: "2,000", label: "Replicates per R scenario", note: "Current baseline coverage: 0.9480 normal and 0.9585 log-log under the specified exponential assumptions." },
    ],
    architecture: ["Audited survival::gbsg cohort and explicit recurrence-or-death endpoint", "Reproducible R survival estimates, intervals, group comparisons, and Cox diagnostics", "Seeded R baseline and scenario simulations with support and availability denominators", "Six-section R Shiny analytical application and versioned aggregate evidence", "Python Streamlit companion serving R-generated clinical artifacts and a bounded NumPy simulation"],
    limitations: ["Historical German node-positive breast cancer data and upstream complete-record selection do not establish modern clinical validity or representativeness.", "The endpoint combines recurrence or death; it is neither overall survival nor recurrence alone. Independent censoring is assumed and late estimates have fewer patients at risk.", "Proportional hazards is flagged globally and for age and grade. Constant hazard ratios have limited interpretation; grade stratification retains evidence of age non-proportionality.", "Modeled associations and exploratory group comparisons are not causal treatment effects. No external patient-level prediction validation is claimed.", "Monte Carlo coverage depends on the specified event/censoring assumptions, sample sizes, and evaluation times; no universally superior interval method is established.", "This educational application does not provide medical advice, diagnosis, treatment selection, or clinical decision support."],
    sources: [
      { label: "Clinical dataset and endpoint", url: `${survivalDocs}/DATA_CARD.md` },
      { label: "Computed survival estimates", url: `${survivalEvidence}/artifacts/overall_survival.csv` },
      { label: "Adjusted Cox associations", url: `${survivalEvidence}/artifacts/cox_hazard_ratios.csv` },
      { label: "Proportional hazards diagnostics", url: `${survivalEvidence}/artifacts/ph_tests.csv` },
      { label: "Current R baseline simulation", url: `${survivalEvidence}/artifacts/baseline_simulation.csv` },
      { label: "Simulation scenarios", url: `${survivalEvidence}/artifacts/simulation_scenarios.csv` },
      { label: "Limitations and responsible use", url: `${survivalDocs}/LIMITATIONS.md` },
      { label: "Streamlit implementation and deployment", url: `${survivalDocs}/STREAMLIT_DEPLOYMENT.md` },
      { label: "Official survival::gbsg documentation", url: "https://stat.ethz.ch/R-manual/R-devel/library/survival/html/gbsg.html" },
    ],
  },
  {
    slug: "aeroinsight-bi",
    name: "AeroInsight BI",
    title: "Airline Operational Performance & Flight Delay Intelligence",
    category: "Aviation · Airlines · Business intelligence",
    seoTitle: "AeroInsight BI — Airline Operations & Flight Delay Intelligence",
    summary: "Native Power BI analysis of 7,001,619 historical US reporting-carrier flights in 2025, using Power Query ETL, a star schema, 34 DAX measures, and a public Streamlit analytics companion.",
    card: {
      title: "Airline Operations & Flight Delay Intelligence",
      description: "Power BI analysis of 7 million reported flights, combining Power Query, DAX, airline benchmarking, and operational trends.",
      highlights: ["7.0 million reported flights", "Five-page Power BI operations report"],
      tags: ["Power BI", "DAX", "Streamlit"],
    },
    glance: {
      problem: "Use historical flight records to monitor punctuality, investigate disruption, and compare operational reliability with volume context.",
      dataset: "US BTS Reporting Carrier On-Time Performance, January–December 2025: 7,001,619 reported flights and 6,879,484 arrival-eligible records.",
      methods: "Official-source ingestion, Power Query ETL, star-schema modeling, 34 explicit DAX measures, airline/airport/route comparisons, and source-to-model reconciliation.",
      finding: "Source-verified on-time arrival rate is 77.69%; 102,876 flights were cancelled and 19,258 diverted. Historical patterns support investigation, not claims of improved operations.",
      technologies: ["Power BI Desktop", "Power Query M", "DAX", "Data modeling", "Python", "Streamlit"],
    },
    image: "/images/aeroinsight-bi-20261203.webp",
    imageAlt: "Authentic AeroInsight BI Power BI Service executive overview with annual flight KPIs, monthly punctuality and reporting-carrier comparisons",
    tags: ["Power BI", "Power Query", "DAX", "Star schema", "Business intelligence", "Streamlit"],
    highlights: ["7,001,619 official 2025 reporting-carrier flight records", "34 explicit DAX measures across five report pages", "240 production reconciliation, integrity, and ranking checks"],
    github: aeroInsight,
    live: "https://app.powerbi.com/view?r=eyJrIjoiMDlhODAwNTUtNDlkNC00MjQ1LThlNWYtOTEwY2VjM2UxNWI5IiwidCI6ImU3ODg5YmJkLTdjZDgtNGVlZS05ZDA3LTE4ZDA1ZjlmNDhjMSIsImMiOjh9&pageName=overview",
    sections: [
      {
        title: "The airline operations question",
        paragraphs: ["How can airlines and airports use historical flight performance records to monitor punctuality, investigate disruption, and compare operational reliability? AeroInsight BI connects flight volumes, delays, cancellations, diversions, and operating context in a native Microsoft Power BI report.", "This is historical descriptive business intelligence, not real-time flight tracking or a flight-delay prediction model. Its findings identify patterns and questions for further investigation; they do not demonstrate reduced delays, lower costs, or implemented operational improvements."],
      },
      {
        title: "Official data and population boundaries",
        paragraphs: ["The project ingests all twelve monthly 2025 archives from the US Department of Transportation's Bureau of Transportation Statistics Reporting Carrier On-Time Performance dataset. Source retrieval records, schema checks, file sizes, and hashes make the inputs reviewable. Reporting Carrier coverage differs from Marketing Carrier coverage and does not represent every flight worldwide.", "There are 6,879,485 ordinary completed flights. One completed flight has missing arrival delay, leaving 6,879,484 arrival-eligible records. Missing delay remains missing; it is never filled with zero or silently counted as on time."],
        table: {
          caption: "Source-reconciled 2025 Reporting Carrier population",
          columns: ["Population", "Records", "Interpretation"],
          rows: [
            ["All reported flights", "7,001,619", "Denominator for cancellation and diversion rates"],
            ["Cancelled", "102,876", "1.47% of all reported flights"],
            ["Diverted", "19,258", "0.28% of all reported flights"],
            ["Arrival-eligible", "6,879,484", "Completed with observed arrival delay"],
            ["On-time eligible arrivals", "5,344,846", "77.69% of eligible arrivals"],
            ["Eligible arrivals delayed 15+ minutes", "1,534,638", "22.31% of eligible arrivals"],
          ],
        },
      },
      {
        title: "Power Query ETL and a star-schema model",
        paragraphs: ["Power Query M performs folder-based ingestion, cleaning, explicit validation, and transformation of the official source records. Independent streaming audits and reference CSV aggregates provide a separate reconciliation path; they do not replace the native Power Query ETL.", "The flight fact table connects to date, reporting-airline, origin-airport, and destination-airport dimensions through single-direction many-to-one relationships. Separate airport roles distinguish departure and arrival context. Two disconnected parameter tables independently control minimum eligible volume and Top N rankings. Native PBIP, TMDL, and PBIR definitions preserve the Power BI implementation."],
      },
      {
        title: "DAX measures with explicit denominators",
        paragraphs: ["Thirty-four explicit DAX measures cover status counts, eligible punctuality, signed and positive delay, reported attribution, missingness, month-over-month comparisons, and volume-aware rankings. Arrival punctuality uses completed flights with observed delay: below 15 minutes is on time, and exactly 15 minutes is delayed. Cancellation and diversion rates use all reported records.", "Mean signed arrival delay is 8.50 minutes and includes early arrivals; mean positive delay among flights arriving after schedule is 45.95 minutes. Zero denominators return BLANK. Prior-month comparisons stay within the available 2025 period; there is no verified 2024 baseline. Reported delay categories retain missingness and show reporting coverage."],
      },
      {
        title: "Five pages for operational investigation",
        paragraphs: ["The five primary pages are Executive overview, Airline performance, Airport & route intelligence, Delay & disruption, and Operational trends. Native slicers, cards, charts, and tables connect flight volume to punctuality and disruption. Two hidden helpers provide directed-route drill-through and a punctuality tooltip.", "Airline and airport comparisons keep eligible-flight denominators visible. Minimum-volume controls reduce the risk of emphasizing tiny groups, but do not adjust for route mix, seasonality, or operating conditions. Native interaction evidence includes January filtering, airport reset behavior, and ABE → BNA route drill-through with 67 flights. Other interaction definitions should not be mistaken for exhaustively tested behavior."],
        visual: {
          src: "/images/aeroinsight-routes-20261203.webp",
          alt: "Authentic AeroInsight BI Power BI Service airport and directed-route intelligence page with airport filters, rankings and route performance tables",
          caption: "Published native Power BI report: airport and route intelligence, rendered from its Power BI Service PDF export. The separate Streamlit companion serves audited aggregates.",
        },
      },
      {
        title: "Historical patterns, not operational impact",
        paragraphs: ["July's on-time rate is 71.11%, compared with 83.37% in September. January has a 3.02% cancellation rate. These are descriptive monthly patterns, not evidence that a specific intervention changed performance. The source documentation also reports carrier comparisons and directed-route rankings with explicit minimum volumes.", "Five reported delay categories—Carrier, Weather, NAS, Security, and Late Aircraft—describe attributed delay minutes among eligible arrivals at least 15 minutes late. Fields are complete for all 1,534,638 such arrivals in the audited sources. Reported attribution is not independently established causal proof, and its applicability differs outside that population."],
        table: {
          caption: "Selected source-verified monthly rates · differing denominators retained",
          columns: ["2025 month", "On-time / eligible arrivals", "Cancelled / all reported flights"],
          rows: [
            ["January", "81.21%", "3.02%"],
            ["July", "71.11%", "2.45%"],
            ["September", "83.37%", "0.51%"],
          ],
        },
      },
      {
        title: "Reconciliation before interpretation",
        paragraphs: ["The populated native model passed 201 annual, monthly, and carrier reconciliation checks plus 39 integrity, control, and ranking checks: 240 production checks in total. Evidence covers dimension uniqueness, foreign-key coverage, independent parameters, empty denominators, carrier ranks, and route metrics against independently audited aggregates.", "These executed checks support consistency of this implementation. They are not independent external certification or validation of future operational outcomes. Tooltip hover, conditional cell colors, every page reset, and controlled full-refresh/latency benchmarks were not all verified, as the source status record explains."],
      },
      {
        title: "Published Power BI report and a public Streamlit companion",
        paragraphs: ["Power BI Desktop, Power Query M, the star-schema semantic model, and DAX form the primary project. The Python Streamlit companion makes the audited reference aggregates publicly explorable without downloading the multi-gigabyte raw sources or installing Power BI.", "The live-app button opens the published native Power BI Service report. The public Publish to web report opens without Microsoft sign-in or a Power BI license. The separate public Streamlit companion does not host a native PBIX report. Companion controls apply to the individual aggregate view; they do not offer arbitrary joint month, airline, and airport filtering. The native report retains its richer model-based filtering architecture."],
      },
    ],
    results: [
      { value: "7,001,619", label: "Reported flights analyzed", note: "Official US BTS Reporting Carrier records; calendar 2025." },
      { value: "77.69%", label: "Source-verified on-time rate", note: "5,344,846 on-time arrivals / 6,879,484 eligible arrivals; missing delay excluded." },
      { value: "34", label: "Explicit DAX measures", note: "Five primary Power BI pages; 240 production reconciliation, integrity, and ranking checks." },
    ],
    architecture: ["Twelve official BTS source archives with schema, hash, and retrieval evidence", "Power Query M ingestion, transformation, and record validation", "Flight fact, four dimensions, and independent minimum-volume/Top-N parameters", "34 explicit DAX measures and five native Power BI report pages", "Independent source aggregates and 240 production reconciliation/integrity/rank checks", "Python Streamlit companion serving committed aggregates for public exploration"],
    limitations: ["Historical calendar-2025 US Reporting Carrier records do not cover every airline or every flight globally; Reporting Carrier and Marketing Carrier populations differ.", "Airlines, airports, and routes have different operating contexts. Comparisons need eligible-volume context and are not causal or risk-adjusted rankings.", "Reported delay categories describe attributed minutes, not independent causal proof. Missing arrival delay is excluded from punctuality rather than imputed as zero.", "There is no verified prior-year baseline, real-time feed, flight-delay prediction model, implemented intervention, measured cost saving, or demonstrated operational improvement.", "The native Power BI report is publicly accessible through Publish to web. Its historical source data and semantic model are public; this mode is unsuitable for confidential data. The separate public Streamlit companion uses audited aggregates rather than hosting the native PBIX report.", "Documented native interaction checks do not establish exhaustive tooltip, formatting, reset, refresh, or cross-device verification."],
    sources: [
      { label: "Official source and project scope", url: `${aeroDocs}/DATA_CARD.md` },
      { label: "Source-verified business findings", url: `${aeroDocs}/BUSINESS_FINDINGS.md` },
      { label: "KPI definitions and denominators", url: `${aeroDocs}/KPI_DEFINITIONS.md` },
      { label: "Star-schema data model", url: `${aeroDocs}/DATA_MODEL.md` },
      { label: "DAX measure source", url: `${aeroEvidence}/dax/measures.dax` },
      { label: "Production validation evidence", url: `${aeroDocs}/VALIDATION.md` },
      { label: "Verified delivery status and limits", url: `${aeroDocs}/STATUS.md` },
      { label: "Public companion implementation", url: `${aeroDocs}/STREAMLIT_DEPLOYMENT.md` },
      { label: "Official BTS data archives", url: "https://transtats.bts.gov/PREZIP/" },
    ],
  },
];
