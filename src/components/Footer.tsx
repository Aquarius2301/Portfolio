export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="mono">© {new Date().getFullYear()} Ta Minh Khang</span>
        <span className="mono">Built with React · TypeScript · Ant Design</span>
      </div>
    </footer>
  )
}
