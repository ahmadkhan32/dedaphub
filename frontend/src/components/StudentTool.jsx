'use client';
import { useEffect, useRef } from 'react';
import { mountStudentTool } from '@/lib/student-ui.mjs';

export default function StudentTool({data,kind}) {
  const root=useRef(null);
  useEffect(()=>mountStudentTool(root.current,data,kind),[data,kind]);
  return <div className="student-tool" ref={root}><p>Loading study tools…</p><noscript>Enable JavaScript to use this tool or visit the programme directory.</noscript></div>;
}
