import type { ReactNode } from "react";
export function PageHeading({eyebrow,title,description,action}:{eyebrow?:string;title:string;description?:string;action?:ReactNode}) {
 return <div className="page-heading"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>;
}
export function Stat({label,value,change,icon}:{label:string;value:string;change?:string;icon?:ReactNode}) {
 return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><strong>{value}</strong>{change && <small>{change}</small>}</div>;
}
export function Tag({children,tone="blue"}:{children:ReactNode;tone?:"blue"|"green"|"amber"|"grey"|"red"}) { return <span className={`tag ${tone}`}>{children}</span>; }
export function Empty({title,body}:{title:string;body:string}) { return <div className="empty"><div className="empty-mark">L</div><b>{title}</b><p>{body}</p></div>; }
