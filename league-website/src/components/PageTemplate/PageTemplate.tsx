import '../../styles/pages/PageTemplate.css';

interface PageTemplateProps {
  title: string;
}

export default function PageTemplate({ title }: PageTemplateProps) {
  return (
    <section className="page-template">
      <div className="page-template-card">
        <h1 className="page-template-title">{title}</h1>
        <p className="page-template-status">This page works</p>
      </div>
    </section>
  );
}
