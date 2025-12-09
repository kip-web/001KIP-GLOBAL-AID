
export const metadata = { title: "001KIP Global Aid" };
export default function Root({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin:0 }}>
        {children}
      </body>
    </html>
  );
}
