'use client';
import { useState, useEffect } from "react";
import styles from './page.module.css';

export default function ListarMedicos() {
    const [ medicos, setMedicos ] = useState([]);

    const listarMedicos = async() => {
        try {
            const response = await fetch('https://api-clinica-2a.onrender.com/medicos');
            if (!response.ok) {
                throw new Error('Erro ao buscar médicos');
            }

            const data = await response.json();
            setMedicos(data);
            
        } catch (error) {
            console.error('Erro: ', error);
        }
    };

    useEffect(() => {
        listarMedicos();
    }, []);

    return (
        <div>
            <h1>Teste</h1>

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Telefone</th>
                        <th>Email</th>
                        <th>Especialidade</th>
                    </tr>
                </thead>

                <tbody>
                    {medicos.map (medico => (
                        <tr key={medico.id}>
                            <td>{medico.id}</td>
                            <td>{medico.nome}</td>
                            <td>{medico.telefone}</td>
                            <td>{medico.email}</td>
                            <td>{medico.especialidade}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}    