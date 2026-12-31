# Technology Alternatives Reference v1.3

# YAXORA TECHNOLOGY ALTERNATIVES REFERENCE — v1.3

**Guided Technology Flexibility
&#xA;**

## 1. Purpose

This reference defines the approved technology alternatives students may use when completing YAXORA internship projects.

Every project brief provides a recommended technology stack. Students may use an approved alternative for the same technology layer, provided it supports the project's mandatory requirements and selected tier.

**Core rule:** Recommended technology is the default. Approved alternatives are optional substitutions, not additional requirements.

## 2. General Rules

1. Students should follow the recommended stack unless they have a valid reason to choose an approved alternative.
2. Students may select **one technology per relevant layer**. They do not need to use every listed option.
3. Alternatives must serve the same purpose as the recommended technology.
4. Only use alternatives relevant to the selected project's requirements and tier.
5. The project brief's tier requirements take priority over this reference.
6. Technologies not listed here are not automatically approved.
7. Students must use tools and services that are available without paid subscriptions or credit-card requirements.
8. Students are responsible for installing, configuring and using their selected technologies.
9. YAXORA does not provide starter code, datasets, APIs, infrastructure or other project resources.
10. Students must declare their selected technology stack in the repository README.

## 3. Approved Technology Alternatives

### 3.1 Full Stack Development (FSD)

|                                  |                   |                                   |
| -------------------------------- | ----------------- | --------------------------------- |
| Frontend framework               | React             | Vue, Angular                      |
| Backend framework                | Node.js + Express | Python + FastAPI, Python + Django |
| Database                         | SQLite            | PostgreSQL, MySQL                 |
| Containerization (when required) | Docker            | Podman                            |

**Tier guidance**

* Beginner and Intermediate: Use the database and application structure permitted by the project brief.
* Advanced and above: Follow the brief's requirements for relational database capabilities and stronger backend architecture.
* Containerization is only required when specified in the project brief.

PostgreSQL and MySQL do not replace a tier requirement if the project brief explicitly requires a different database capability.

### 3.2 Web Development (WEB)

|                                    |            |              |
| ---------------------------------- | ---------- | ------------ |
| Programming language               | JavaScript | TypeScript   |
| Frontend framework (when required) | React      | Vue, Angular |

HTML5 and CSS3 remain the foundational web technologies. No alternatives are specified for these layers.

**Tier guidance:** Use a frontend framework only when the selected project's requirements call for one. Follow the brief's requirements for responsiveness, routing, state management, forms, testing and deployment.

### 3.3 Data Science & Analytics (DSC)

|                              |            |                    |
| ---------------------------- | ---------- | ------------------ |
| Programming language         | Python     | R                  |
| Data processing (Python)     | pandas     | Polars             |
| Data processing (R)          | dplyr      | None               |
| Visualization (Python)       | Matplotlib | Plotly             |
| Visualization (R)            | ggplot2    | None               |
| SQL database (when required) | SQLite     | DuckDB, PostgreSQL |

**Compatibility rules**

* Students choosing Python should use Python-compatible alternatives.
* Students choosing R should use R-compatible alternatives.
* Do not combine alternatives from different language ecosystems unless the project brief explicitly requires it.

Students are responsible for sourcing their own datasets.

### 3.4 AI & Machine Learning (AML)

|                                          |              |            |
| ---------------------------------------- | ------------ | ---------- |
| Programming language                     | Python       | R          |
| Data processing (Python)                 | pandas       | Polars     |
| Data processing (R)                      | dplyr        | None       |
| Machine learning (Python)                | Scikit-learn | None       |
| Machine learning (R)                     | Tidymodels   | Caret      |
| Neural network framework (when required) | PyTorch      | TensorFlow |
| API framework (when required)            | FastAPI      | Flask      |

**Compatibility rules**

* Use libraries compatible with the selected programming language.
* Neural network frameworks are relevant only when the project brief requires neural network development.
* API frameworks are relevant only when the project brief requires an inference API.

Students are responsible for sourcing their own datasets.

### 3.5 AI Agents (AGT)

|                                           |          |                        |
| ----------------------------------------- | -------- | ---------------------- |
| Programming language                      | Python   | JavaScript, TypeScript |
| Schema validation (Python)                | Pydantic | None                   |
| Schema validation (JavaScript/TypeScript) | Zod      | None                   |
| Local LLM runtime                         | Ollama   | None                   |

**LLM policy:** Ollama is the approved local LLM runtime at launch. Hosted LLM services are not approved under this reference.

Use the schema-validation option compatible with the selected programming language. The project brief determines the required agent behaviour, tool usage, memory, guardrails and testing evidence.

### 3.6 Cybersecurity (CYB)

|                                            |                   |                                 |
| ------------------------------------------ | ----------------- | ------------------------------- |
| Programming / scripting language           | Python            | Bash, PowerShell                |
| Demo application framework (when required) | Node.js + Express | Python + Flask, Python + Django |

Students must create their own demonstration applications and security-testing resources where the project requires them.

Security tools and scanning requirements are determined by the project brief. This reference does not introduce additional mandatory scanners or tools.

### 3.7 Mobile App Development (MOB)

|                              |                     |         |
| ---------------------------- | ------------------- | ------- |
| Mobile development framework | React Native + Expo | Flutter |

Students may choose either framework. The selected framework must support the project's mandatory mobile requirements.

### 3.8 DevOps & Cloud Engineering (DOP)

|                                        |                |                |
| -------------------------------------- | -------------- | -------------- |
| Containerization                       | Docker         | Podman         |
| Container orchestration                | Docker Compose | Podman Compose |
| Infrastructure as Code (when required) | Terraform      | OpenTofu       |

Use only the layers required by the selected project brief. All required work must remain demonstrable through repository evidence and locally reproducible project resources.

## 4. Technology Selection and README Declaration

Students must document their selected stack in the repository's README.

Include the relevant technologies:

* Programming language
* Frontend or mobile framework, if applicable
* Backend framework, if applicable
* Database, if applicable
* Other major technologies required by the project

If an approved alternative is selected, students should identify it in the README.

Students do not need to list technologies that are not relevant to their project.

## 5. Compatibility with Project Briefs and Evaluation

1. The project brief defines the actual project requirements and recommended stack.
2. This reference identifies which technology substitutions are approved.
3. Students must satisfy the same mandatory project requirements regardless of their technology choice.
4. Technology selection does not change the tier, mandatory requirement count or pass threshold.
5. The evaluation engine evaluates repository evidence against the project requirements. It does not award extra credit for choosing a particular framework.
6. Requirements should be evaluated by their intended outcomes wherever possible, rather than by framework-specific implementation details.
7. Technology-specific evidence interpretation should only be used when necessary to assess an equivalent requirement.

## 6. Final Policy

* **Recommended stack:** The default technology choice provided in the project brief.
* **Approved alternatives:** Optional substitutions listed in this reference.
* **Student choice:** Select one suitable technology per relevant layer.
* **Project requirements:** Must be satisfied regardless of the selected technology.
* **Evaluation:** Based on repository evidence and mandatory requirements, not technology preference.

This reference provides flexibility without changing project difficulty, evaluation rules or internship requirements.
