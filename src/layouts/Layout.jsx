import Header from "../components/Header";

export default function Layout({ children }) {
  return (
    <>
      {/* ✅ Your fixed header */}
      <Header logo="/images/logo.png" />

      {/* ✅ Main content area — spaced below header */}
      <main className="pt-24 px-4">{children}</main>
    </>
  );
}
