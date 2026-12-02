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
                        description: "From subtle to full-on, instantly.",
                    },
                    {
                        title: "Fine Grain",
                        description: "One fine grain, no other styles.",
                    },
                    {
                        title: "Static or Animated",
                        description: "Still like a photo, or animated like an old projector.",
                    },
                    {
                        title: "Turn It On and Off",
                        description: "From the menu bar, without opening settings.",
                    },
                    {
                        title: "Check for Updates",
                        description: "Look for new versions from the app menu.",
                    },
                    {
                        title: "Built-in Lo-Fi Station",
                        description: "Relaxing lo-fi music in the app. Set the mood while you work.",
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
                footer: "Free 7-day trial, no card. Then a one-time license with lifetime access, for one Mac.",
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
                        description: "De sutil a intenso, na hora.",
                    },
                    {
                        title: "Grão fino",
                        description: "Um grão fino, sem outros estilos.",
                    },
                    {
                        title: "Estático ou Animado",
                        description: "Parado como foto ou animado como projetor.",
                    },
                    {
                        title: "Liga e desliga na hora",
                        description: "Pela barra de menus, sem abrir ajustes.",
                    },
                    {
                        title: "Procure atualizações",
                        description: "Confira versões novas pelo menu do app.",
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
                footer: "Teste grátis por 7 dias, sem cartão. Depois, licença de pagamento único, com acesso vitalício, para um Mac.",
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