import type { ReactNode } from "react";

type Props = { title: string; lead: string; children?: ReactNode; action?: string };

const PageHead = ({ title, lead, children, action = "Start a project" }: Props) => (
  <section className={`page-head${children ? " has-visual" : ""}`}>
    <div className="wrap">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="actions">
          <a href="#contact" className="button">{action}</a>
        </div>
      </div>
      {children}
    </div>
  </section>
);

export default PageHead;
