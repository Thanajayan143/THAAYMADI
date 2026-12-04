import type { ReactNode } from 'react';
interface PageHeadingProps { title:string; description?:string; action?:ReactNode; }
export default function PageHeading({title,description,action}:PageHeadingProps){return <div className="reveal mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div className="min-w-0"><h1 className="text-2xl font-semibold leading-relaxed sm:text-3xl">{title}</h1>{description&&<p className="mt-2 max-w-2xl text-sm leading-relaxed text-subtle">{description}</p>}</div>{action&&<div className="shrink-0">{action}</div>}</div>;}
