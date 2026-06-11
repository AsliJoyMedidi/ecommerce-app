import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div>
      <Sidebar />

      <div
        style={{
          marginLeft: "240px",
          padding: "20px",
        }}
      >
        {children}
      </div>
    </div>
  );
}