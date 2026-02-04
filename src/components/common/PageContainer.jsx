function PageContainer({ title, children }) {
  return (
    <div className="bg-white rounded shadow p-6">
      {title && (
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
      )}
      {children}
    </div>
  );
}

export default PageContainer;
