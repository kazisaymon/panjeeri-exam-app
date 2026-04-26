import Sidebar from "../molecules/Sidebar";

const MainTemplate = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)", transition: "background 0.3s" }}>
      <Sidebar />
      <main style={{
        marginLeft: "220px",
        flex: 1,
        padding: "28px 32px",
        minHeight: "100vh",
        color: "var(--text-primary)",
      }}>
        {children}
      </main>
    </div>
  );
};

export default MainTemplate;
