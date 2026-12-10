const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <header className="border-b bg-card">
        <div className="mx-auto box-content max-w-page px-6 py-3.5">
          <span className="font-heading text-heading-md">Claims desk</span>
        </div>
      </header>
      <main className="py-page-y">
        <div className="mx-auto box-content max-w-page px-page-x">
          {children}
        </div>
      </main>
    </>
  );
};

export default AuthLayout;
