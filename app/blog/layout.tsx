export default function BlogLayout(
    {children}: Readonly<{
        children: React.ReactNode;
    }>) {
    return (
        <div>
            <h1>layout du blog</h1>
            {children}
        </div>
  )
}
