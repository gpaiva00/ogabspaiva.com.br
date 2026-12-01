(function () {
    "use strict";

    var translations = {
        en: {
            hero: {
                title: "Granulay",
                subtitle: "Beautify your Mac screen",
                description:
                    "Brings authentic vintage grain texture to your Mac in real-time. Experience the warmth of analog visuals with modern convenience — your screen will never look the same.",
                downloadMac: "Download for Mac",
            },
            features: {
                title: "Crafted for You",
                subtitle: "Every detail designed to enhance your visual experience.",
                items: [
                    {
                        title: "Grain Intensity",
                        description: "From subtle to full-blown. Fine-tune the texture to match your aesthetic preference.",
                    },
                    {
                        title: "Grain Styles",
                        description: "Choose from fine, medium, or coarse. Each style is a different analog era.",
                    },
                    {
                        title: "Keep Brightness",
                        description: "Texture without dimming. Your screen stays vibrant while gaining character.",
                    },
                    {
                        title: "Static or Animated Grain",
                        description: "Pick a still grain for a photographic texture, or animated for that old-projector flicker.",
                    },
                    {
                        title: "Matte Mode",
                        description: "A matte finish that softens reflections and gives your screen a proper analog-film look.",
                    },
                    {
                        title: "Built-in Lo-Fi Station",
                        description: "Relaxing lo-fi music directly in the app. Set the mood while you work.",
                    },
                ],
                comingSoonLabel: "Coming soon",
            },
            install: {
                intro: "Five steps to install on your Mac.",
                requirement: "Requires macOS 13 or later.",
                steps: [
                    {
                        title: "Download the app",
                        support: "Get Granulay.dmg",
                        label: "Step 1 of 5: Download the app. Get Granulay.dmg.",
                    },
                    {
                        title: "Drag to Applications",
                        support: "Into the Applications folder",
                        label: "Step 2 of 5: Drag to Applications. Into the Applications folder.",
                    },
                    {
                        title: "Open from the menu bar",
                        support: "It does not show in the Dock",
                        label: "Step 3 of 5: Open from the menu bar. It does not show in the Dock.",
                    },
                    {
                        title: "Click Open Anyway",
                        support: "In Privacy & Security",
                        label: "Step 4 of 5: Click Open Anyway. In Privacy & Security.",
                    },
                    {
                        title: "Activate your license",
                        support: "Key in the Gumroad receipt",
                        label: "Step 5 of 5: Activate your license. Key in the Gumroad receipt.",
                    },
                ],
                footer: "Free 7-day trial. Then a US$ 9 license.",
            },
            footer: {
                title: "Get in Touch",
                privacy: "Privacy Policy",
                terms: "Terms of Use",
                rights: "All rights reserved.",
            },
        },
        pt: {
            hero: {
                title: "Granulay",
                subtitle: "Transforme a tela do seu Mac",
                description:
                    "Traga a autêntica textura de grão vintage para o seu Mac em tempo real. Experimente o calor dos visuais analógicos com a conveniência moderna — sua tela nunca mais será a mesma.",
                downloadMac: "Baixar para Mac",
            },
            features: {
                title: "Feito para Você",
                subtitle: "Cada detalhe projetado para aprimorar sua experiência visual.",
                items: [
                    {
                        title: "Intensidade do Grão",
                        description: "De sutil a intenso. Ajuste a textura para combinar com sua preferência estética.",
                    },
                    {
                        title: "Estilos de Grão",
                        description: "Escolha entre fino, médio ou grosso. Cada estilo é uma era analógica diferente.",
                    },
                    {
                        title: "Manter Brilho",
                        description: "Textura sem escurecer. Sua tela permanece vibrante enquanto ganha personalidade.",
                    },
                    {
                        title: "Grão Estático ou Animado",
                        description: "Escolha entre um grão parado, tipo textura fotográfica, ou animado, com vida de projetor antigo.",
                    },
                    {
                        title: "Modo Fosco",
                        description: "Um acabamento fosco que suaviza reflexos e dá à sua tela aquela cara de filme analógico.",
                    },
                    {
                        title: "Estação Lo-Fi Integrada",
                        description: "Música lo-fi relaxante diretamente no app. Defina o clima enquanto você trabalha.",
                    },
                ],
                comingSoonLabel: "Em breve",
            },
            install: {
                intro: "Cinco passos para instalar no Mac.",
                requirement: "Requer macOS 13 ou mais recente.",
                steps: [
                    {
                        title: "Baixe o app",
                        support: "Baixe o Granulay.dmg",
                        label: "Passo 1 de 5: Baixe o app. Baixe o Granulay.dmg.",
                    },
                    {
                        title: "Arraste para Aplicativos",
                        support: "Para a pasta Aplicativos",
                        label: "Passo 2 de 5: Arraste para Aplicativos. Para a pasta Aplicativos.",
                    },
                    {
                        title: "Abra pelo menu bar",
                        support: "Não aparece no Dock",
                        label: "Passo 3 de 5: Abra pelo menu bar. Não aparece no Dock.",
                    },
                    {
                        title: "Abrir Mesmo Assim",
                        support: "Em Privacidade e Segurança",
                        label: "Passo 4 de 5: Abrir Mesmo Assim. Em Privacidade e Segurança.",
                    },
                    {
                        title: "Ative a licença",
                        support: "Chave no recibo do Gumroad",
                        label: "Passo 5 de 5: Ative a licença. Chave no recibo do Gumroad.",
                    },
                ],
                footer: "Teste grátis por 7 dias. Depois, US$ 9.",
            },
            footer: {
                title: "Entre em Contato",
                privacy: "Política de Privacidade",
                terms: "Termos de Uso",
                rights: "Todos os direitos reservados.",
            },
        },
    };

    var browserLang =
        navigator.language || (navigator.languages && navigator.languages[0]);
    var lang = browserLang && browserLang.toLowerCase().startsWith("pt")
        ? "pt"
        : "en";

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    function resolve(path, obj) {
        return path.split(".").reduce(function (acc, key) {
            return acc && acc[key] !== undefined ? acc[key] : null;
        }, obj);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        var value = resolve(key, translations[lang]);
        if (value && typeof value === "string") {
            el.textContent = value;
        } else {
            console.warn("[i18n] Missing translation for key: " + key + " (lang: " + lang + ")");
        }
    });

    // Rótulos acessíveis que precisam de attribute em vez de textContent (ex.: aria-label).
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-aria");
        var value = resolve(key, translations[lang]);
        if (value && typeof value === "string") {
            el.setAttribute("aria-label", value);
        } else {
            console.warn("[i18n] Missing translation for key: " + key + " (lang: " + lang + ")");
        }
    });
})();