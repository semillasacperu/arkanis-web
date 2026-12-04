document.addEventListener("DOMContentLoaded", () => {
    /* ========================================================================
       1. MENÚ MÓVIL RESPONSIVE
       ======================================================================== */
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* ========================================================================
       2. SIMULACIÓN DE PIPELINE CIFRADO EN HERO SECTION
       ======================================================================== */
    const pipelineNodes = document.querySelectorAll(".pipeline-node");
    const liveLogText = document.getElementById("liveLogText");

    const securityLogs = [
        "> [OK] Capa Aplicación: Validación de esquemas y sanitización activa.",
        "> [OK] Túnel TLS 1.3 + Certificate Pinning verificado sin anomalías.",
        "> [OK] Auditoría SAST & WAF Cloud: 0 vulnerabilidades críticas detectadas."
    ];

    let currentLayer = 0;

    if (pipelineNodes.length > 0 && liveLogText) {
        setInterval(() => {
            pipelineNodes.forEach((node) => node.classList.remove("active"));
            currentLayer = (currentLayer + 1) % pipelineNodes.length;
            pipelineNodes[currentLayer].classList.add("active");
            liveLogText.textContent = securityLogs[currentLayer];
        }, 3200);
    }

    /* ========================================================================
       3. EFECTO SPOTLIGHT HOVER EN BENTO GRID
       ======================================================================== */
    const bentoCards = document.querySelectorAll(".bento-card");

    bentoCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    /* ========================================================================
       4. CHECKLIST INTERACTIVO DE MADUREZ DIGITAL
       ======================================================================== */
    const checklistContainer = document.getElementById("readinessChecklist");
    const readinessScoreEl = document.getElementById("readinessScore");
    const readinessStatusEl = document.getElementById("readinessStatus");
    const readinessRecommendationEl = document.getElementById("readinessRecommendation");
    const applyReadinessBtn = document.getElementById("applyReadinessBtn");
    const planSelectDropdown = document.getElementById("projectScope");

    if (checklistContainer && readinessScoreEl && readinessStatusEl) {
        const checkboxes = checklistContainer.querySelectorAll('input[type="checkbox"]');

        const updateReadiness = () => {
            let totalScore = 0;
            checkboxes.forEach((cb) => {
                if (cb.checked) totalScore += Number(cb.value);
            });

            readinessScoreEl.textContent = `${totalScore}%`;

            if (totalScore <= 25) {
                readinessStatusEl.textContent = "Exposición Alta";
                readinessStatusEl.style.color = "#F87171";
                readinessRecommendationEl.textContent =
                    "Tu ecosistema presenta brechas críticas visibles. Recomendamos iniciar con nuestra Auditoría Express (48h).";
            } else if (totalScore <= 75) {
                readinessStatusEl.textContent = "Madurez Intermedia";
                readinessStatusEl.style.color = "#FBBF24";
                readinessRecommendationEl.textContent =
                    "Tienes controles base, pero aún existen vectores de ataque abiertos. Recomendamos reforzar con SAST y WAF gestionado.";
            } else {
                readinessStatusEl.textContent = "Base Sólida";
                readinessStatusEl.style.color = "#10B981";
                readinessRecommendationEl.textContent =
                    "Buen nivel preventivo. Podemos ayudarte a escalar arquitectura cloud y certificar cumplimiento continuo.";
            }
        };

        checkboxes.forEach((cb) => cb.addEventListener("change", updateReadiness));

        if (applyReadinessBtn && planSelectDropdown) {
            applyReadinessBtn.addEventListener("click", () => {
                planSelectDropdown.value = "Diagnóstico Express 48h";
            });
        }
    }

    /* ========================================================================
       5. SELECTOR DE ENFOQUE EN PAQUETES ESCALABLES
       ======================================================================== */
    const toggleButtons = document.querySelectorAll(".toggle-btn");
    const planCards = document.querySelectorAll(".plan-card");

    toggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            toggleButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const focus = btn.getAttribute("data-focus");

            planCards.forEach((card) => {
                const categories = card.getAttribute("data-category") || "";
                if (focus === "all" || categories.includes(focus)) {
                    card.classList.remove("dimmed");
                } else {
                    card.classList.add("dimmed");
                }
            });
        });
    });

    /* Preselección automática de plan al hacer clic en su botón CTA */
    document.querySelectorAll("[data-select-plan]").forEach((cta) => {
        cta.addEventListener("click", () => {
            const chosenPlan = cta.getAttribute("data-select-plan");
            if (planSelectDropdown && chosenPlan) {
                planSelectDropdown.value = chosenPlan;
            }
        });
    });

    /* ========================================================================
       6. PESTAÑAS DINÁMICAS DE CASOS DE USO POR INDUSTRIA
       ======================================================================== */
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetId = `panel-${tab.getAttribute("data-tab")}`;

            tabButtons.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            tabPanels.forEach((panel) => {
                panel.classList.toggle("active", panel.id === targetId);
            });
        });
    });

    /* ========================================================================
       7. VALIDACIÓN DEL FORMULARIO DE DIAGNÓSTICO EXPRESS (48H)
       ======================================================================== */
    const diagnosticForm = document.getElementById("diagnosticForm");
    const formFeedback = document.getElementById("formFeedback");

    if (diagnosticForm && formFeedback) {
        diagnosticForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const corpEmail = document.getElementById("corpEmail").value.trim();
            const targetUrl = document.getElementById("targetUrl").value.trim();
            const scope = document.getElementById("projectScope").value;

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!fullName || !corpEmail || !targetUrl) {
                formFeedback.textContent = "Por favor, completa todos los campos obligatorios (*).";
                formFeedback.className = "form-feedback error";
                return;
            }

            if (!emailRegex.test(corpEmail)) {
                formFeedback.textContent = "Ingresa un correo electrónico corporativo válido.";
                formFeedback.className = "form-feedback error";
                return;
            }

            formFeedback.textContent = `Solicitud registrada para ${fullName} (${scope}). Un Arquitecto de Soluciones enviará el diagnóstico a ${corpEmail} en menos de 48h.`;
            formFeedback.className = "form-feedback success";
            diagnosticForm.reset();
        });
    }
});