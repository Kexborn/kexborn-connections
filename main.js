import { BoardData, RatingData } from "./data.js";
import { BoardSheet, RatingSheet } from "./sheets.js";

Hooks.once("init", function() {
    console.log("Kexborn Connections | Инициализация модуля связей и рейтингов...");

    // Регистрируем модели данных
    CONFIG.Actor.dataModels["kexborn-connections.board"] = BoardData;
    CONFIG.Actor.dataModels["kexborn-connections.rating"] = RatingData;

    // Регистрируем листы актеров (совместимо с v13 и v14)
    const DocSheetConfig = foundry.applications?.apps?.DocumentSheetConfig ?? DocumentSheetConfig;
    DocSheetConfig.registerSheet(Actor, "kexborn-connections", BoardSheet, { types: ["kexborn-connections.board"], makeDefault: true });
    DocSheetConfig.registerSheet(Actor, "kexborn-connections", RatingSheet, { types: ["kexborn-connections.rating"], makeDefault: true });

    // Регистрируем настройку темы (все 12 тем из kexborn-connections.css)
    game.settings.register("kexborn-connections", "theme", {
        name: "KEXBORN.SettingsThemeName",
        hint: "KEXBORN.SettingsThemeHint",
        scope: "world",
        config: true,
        type: String,
        choices: {
            "dnd": "KEXBORN.ThemeDnD",
            "dnd-dark": "KEXBORN.ThemeDnDDark",
            "dark": "KEXBORN.ThemeDark",
            "scifi-light-blue": "KEXBORN.ThemeScifiLightBlue",
            "scifi-dark-blue": "KEXBORN.ThemeScifiDarkBlue",
            "scifi-red": "KEXBORN.ThemeScifiRed",
            "scifi-green": "KEXBORN.ThemeScifiGreen",
            "scifi-orange": "KEXBORN.ThemeScifiOrange",
            "scifi-violet": "KEXBORN.ThemeScifiViolet",
            "scifi-grey": "KEXBORN.ThemeScifiGrey",
            "universal": "KEXBORN.ThemeUniversal",
            "universal-dark": "KEXBORN.ThemeUniversalDark"
        },
        default: "dnd-dark",
        onChange: () => {
            Object.values(ui.windows).forEach(w => {
                if (w.document && (w.document.type === "kexborn-connections.board" || w.document.type === "kexborn-connections.rating")) {
                    w.render();
                }
            });
        }
    });
});

// Инфоблок с версией модуля, почтой, Boosty и ссылкой на README_LANGUAGES.txt в окне настроек
Hooks.on("renderSettingsConfig", (app, html) => {
    const root = html instanceof HTMLElement ? html : html[0];
    if (!root || root.querySelector(".kbc-settings-info")) return;

    const moduleData = game.modules.get("kexborn-connections");
    const version = moduleData?.version || "1.0.2";
    const readmeUrl = foundry.utils.getRoute
        ? foundry.utils.getRoute("modules/kexborn-connections/README_LANGUAGES.txt")
        : "modules/kexborn-connections/README_LANGUAGES.txt";

    const infoBox = document.createElement("div");
    infoBox.className = "kbc-settings-info";
    infoBox.style.cssText = "padding: 10px 12px; margin: 6px 0 12px 0; border: 1px solid rgba(128, 128, 128, 0.4); border-radius: 6px; background: rgba(128, 128, 128, 0.12); font-size: 13px; line-height: 1.5;";
    infoBox.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; padding-bottom: 6px; border-bottom: 1px solid rgba(128, 128, 128, 0.25);">
            <strong style="font-size: 14px;">Kexborn Connections</strong>
            <span style="padding: 2px 8px; border-radius: 4px; background: rgba(128, 128, 128, 0.25); font-weight: bold; font-size: 12px;">${game.i18n.localize("KEXBORN.ModuleVersion")}: v${version}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
            <div>
                <i class="fas fa-envelope" style="width: 18px; text-align: center;"></i>
                <a href="mailto:kexborn@mail.ru" style="font-weight: bold; text-decoration: underline;">kexborn@mail.ru</a>
                — ${game.i18n.localize("KEXBORN.InfoEmailHint")}
            </div>
            <div>
                <i class="fas fa-heart" style="width: 18px; text-align: center; color: #f15f2c;"></i>
                <a href="https://boosty.to/kexborn" target="_blank" rel="noopener noreferrer" style="font-weight: bold; text-decoration: underline;">https://boosty.to/kexborn</a>
                — ${game.i18n.localize("KEXBORN.InfoBoostyHint")}
            </div>
        </div>
        <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed rgba(128, 128, 128, 0.35);">
            <a href="${readmeUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 4px; border: 1px solid rgba(128, 128, 128, 0.5); background: rgba(128, 128, 128, 0.2); color: inherit; text-decoration: none; font-weight: bold; font-size: 12px;">
                <i class="fas fa-globe"></i>
                Additional Languages (DE, FR, ES, IT, PT, PL, JA, ZH) — README
            </a>
        </div>
    `;

    const section = root.querySelector(
        'section[data-category="kexborn-connections"], section[data-tab="kexborn-connections"], .category[data-category="kexborn-connections"]'
    );
    if (section) {
        const header = section.querySelector("h2, h3, .module-header");
        if (header) header.after(infoBox);
        else section.prepend(infoBox);
        return;
    }

    const firstControl = root.querySelector(
        '[name^="kexborn-connections."], [data-setting-id^="kexborn-connections."], button[data-key^="kexborn-connections."]'
    );
    const firstGroup = firstControl?.closest(".form-group");
    if (firstGroup) {
        firstGroup.before(infoBox);
    }
});