import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useState } from "react";
import { logoutUser } from "../../store/authSlice";
import { setLanguage, setTheme } from "../../store/settingsSlice";
import { useTranslation } from "../../translations";

const THEMES = [
  { key: "light", icon: "☀️" },
  { key: "dark", icon: "🌙" },
  { key: "purple", icon: "💜" },
  { key: "green", icon: "🌿" },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { currentUser } = useSelector((s) => s.auth);
  const { language, theme } = useSelector((s) => s.settings);
  const tr = useTranslation(language);
  const [showSettings, setShowSettings] = useState(false);

  const navItems = [
    { icon: "📚", label: tr.nav_exams, href: "/exams" },
    { icon: "📊", label: tr.nav_results, href: "/results" },
    { icon: "🏆", label: tr.nav_ranking, href: "/ranking" },
    { icon: "🤖", label: tr.nav_ai, href: "#", disabled: true },
    { icon: "📖", label: tr.nav_notes, href: "#", disabled: true },
    { icon: "📚", label: tr.nav_library, href: "#", disabled: true },
    { icon: "🎯", label: tr.nav_practice, href: "#", disabled: true },
  ];

  const handleLogout = () => {
    dispatch(logoutUser());
    router.push("/login");
  };

  const themeLabels = {
    light: tr.theme_light,
    dark: tr.theme_dark,
    purple: tr.theme_purple,
    green: tr.theme_green,
  };

  const sidebarStyle = {
    width: "220px", minHeight: "100vh",
    background: "var(--sidebar-bg)", borderRight: "1px solid var(--sidebar-border)",
    display: "flex", flexDirection: "column",
    position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 40,
    transition: "background 0.3s, border-color 0.3s",
  };

  return (
    <aside style={sidebarStyle}>
      {/* Logo */}
      <div style={{ padding: "18px 18px 14px", borderBottom: "1px solid var(--sidebar-border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, var(--purple-main), var(--purple))",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: "17px", fontWeight: "900",
            boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
          }}>✕</div>
          <div>
            <div style={{ fontWeight: "800", fontSize: "15px", color: "var(--text-primary)", lineHeight: 1.1 }}>{tr.app_name}</div>
            <div style={{ fontSize: "10px", color: "var(--purple-main)", fontWeight: "600", letterSpacing: "0.3px" }}>{tr.app_tagline}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
        {navItems.map((item) => {
          const isActive = router.pathname === item.href;
          return (
            <button
              key={item.label}
              onClick={() => !item.disabled && item.href !== "#" && router.push(item.href)}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: "10px",
                padding: "9px 18px", border: "none",
                background: isActive ? "var(--nav-active-bg)" : "transparent",
                color: isActive ? "var(--nav-active-color)" : item.disabled ? "var(--text-muted)" : "var(--text-secondary)",
                fontFamily: "inherit", fontSize: "13.5px",
                fontWeight: isActive ? "700" : "400",
                cursor: item.disabled ? "default" : "pointer",
                textAlign: "left",
                borderLeft: isActive ? "3px solid var(--purple-main)" : "3px solid transparent",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => {
                if (!isActive && !item.disabled) {
                  e.currentTarget.style.background = "var(--nav-hover-bg)";
                  e.currentTarget.style.color = "var(--nav-hover-color)";
                }
              }}
              onMouseLeave={e => {
                if (!isActive && !item.disabled) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }
              }}
            >
              <span style={{ fontSize: "16px", width: "22px", textAlign: "center", flexShrink: 0 }}>{item.icon}</span>
              <span>{item.label}</span>
              {item.disabled && (
                <span style={{
                  marginLeft: "auto", fontSize: "9px", color: "var(--purple-main)",
                  background: "var(--purple-soft)", padding: "2px 6px", borderRadius: "6px", fontWeight: "600",
                }}>{tr.coming_soon}</span>
              )}
            </button>
          );
        })}

        {/* Settings Toggle */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: "10px",
            padding: "9px 18px", border: "none",
            background: showSettings ? "var(--nav-active-bg)" : "transparent",
            color: showSettings ? "var(--nav-active-color)" : "var(--text-secondary)",
            fontFamily: "inherit", fontSize: "13.5px", cursor: "pointer",
            textAlign: "left",
            borderLeft: showSettings ? "3px solid var(--purple-main)" : "3px solid transparent",
            transition: "all 0.15s", marginTop: "4px",
          }}
          onMouseEnter={e => {
            if (!showSettings) {
              e.currentTarget.style.background = "var(--nav-hover-bg)";
              e.currentTarget.style.color = "var(--nav-hover-color)";
            }
          }}
          onMouseLeave={e => {
            if (!showSettings) {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-secondary)";
            }
          }}
        >
          <span style={{ fontSize: "16px", width: "22px", textAlign: "center" }}>⚙️</span>
          <span>{tr.settings}</span>
          <span style={{ marginLeft: "auto", fontSize: "12px", color: "var(--text-muted)" }}>{showSettings ? "▲" : "▼"}</span>
        </button>

        {/* Settings Panel */}
        {showSettings && (
          <div style={{
            margin: "6px 12px", background: "var(--purple-soft)",
            borderRadius: "12px", padding: "12px", border: "1px solid var(--purple-mid)",
          }}>
            {/* Language */}
            <div style={{ marginBottom: "12px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {tr.language}
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                {[{ key: "bn", label: "বাং" }, { key: "en", label: "EN" }].map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => dispatch(setLanguage(key))}
                    style={{
                      flex: 1, padding: "6px 0", border: "none", borderRadius: "8px",
                      background: language === key ? "var(--purple-main)" : "var(--card-bg)",
                      color: language === key ? "#fff" : "var(--text-secondary)",
                      fontFamily: "inherit", fontSize: "12px", fontWeight: "700",
                      cursor: "pointer", transition: "all 0.15s",
                      boxShadow: language === key ? "0 2px 8px rgba(124,58,237,0.3)" : "none",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme */}
            <div>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {tr.theme}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {THEMES.map(({ key, icon }) => (
                  <button
                    key={key}
                    onClick={() => dispatch(setTheme(key))}
                    style={{
                      padding: "6px 4px", border: "none", borderRadius: "8px",
                      background: theme === key ? "var(--purple-main)" : "var(--card-bg)",
                      color: theme === key ? "#fff" : "var(--text-secondary)",
                      fontFamily: "inherit", fontSize: "11px", fontWeight: "600",
                      cursor: "pointer", transition: "all 0.15s",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: "4px",
                      boxShadow: theme === key ? "0 2px 8px rgba(124,58,237,0.3)" : "none",
                    }}
                  >
                    <span style={{ fontSize: "13px" }}>{icon}</span>
                    <span>{themeLabels[key]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* User */}
      {currentUser && (
        <div style={{
          padding: "12px 14px", borderTop: "1px solid var(--sidebar-border)",
          display: "flex", alignItems: "center", gap: "10px",
        }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "50%",
            background: "linear-gradient(135deg, var(--purple-main), var(--purple-soft))",
            color: "#fff", fontWeight: "700", fontSize: "14px",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            border: "2px solid var(--purple-mid)",
          }}>{currentUser.name.charAt(0).toUpperCase()}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{tr.student}</div>
          </div>
          <button onClick={handleLogout} title={tr.logout}
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "18px", padding: "2px", flexShrink: 0 }}>
            ⏻
          </button>
        </div>
      )}
    </aside>
  );
};
export default Sidebar;
