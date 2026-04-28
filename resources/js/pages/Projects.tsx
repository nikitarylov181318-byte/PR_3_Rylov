import React from 'react';

interface Project {
    id: number;
    name: string;
    status: string;
}

interface Props {
    projects: Project[];
    title?: string;
}

export default function Projects({ projects, title = 'Проєкти' }: Props) {
    return (
        <div style={{
            padding: '40px',
            fontFamily: 'Arial, sans-serif',
            maxWidth: '800px',
            margin: '0 auto',
            backgroundColor: '#1a1a1a',
            minHeight: '100vh',
            color: '#fff'
        }}>
            <h1 style={{ color: '#fff', marginBottom: '30px' }}>{title}</h1>
            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: '1px solid #444',
                boxShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}>
                <thead>
                    <tr style={{ backgroundColor: '#2a2a2a', borderBottom: '2px solid #444' }}>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#fff', width: '10%' }}>ID</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#fff', width: '50%' }}>Назва проєкту</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#fff', width: '40%' }}>Статус</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((project) => (
                        <tr key={project.id} style={{ borderBottom: '1px solid #333' }}>
                            <td style={{ padding: '12px', color: '#ccc' }}>{project.id}</td>
                            <td style={{ padding: '12px', color: '#ccc' }}>{project.name}</td>
                            <td style={{ padding: '12px', color: '#ccc' }}>{project.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
