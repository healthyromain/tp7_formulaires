import { useState } from 'react';
import { TextField } from '../../components/text-field';
import { PasswordInput } from '../../components/password-input';
import { Code } from '../../components/code';

type FormData = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

export function Exercice3() {
    const [inputValues, setInputValues] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });

    const [submittedValues, setSubmittedValues] = useState<FormData | null>(null);

    const handleChange = (field: keyof FormData, value: string) => {
        setInputValues(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedValues(inputValues);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>EXERCICE 3</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <TextField
                    label="PRÉNOM"
                    required
                    value={inputValues.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                />
                <TextField
                    label="NOM"
                    required
                    value={inputValues.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                />
                <TextField
                    label="ADRESSE E-MAIL"
                    type="email"
                    required
                    value={inputValues.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                />
                <PasswordInput
                    label="MOT DE PASSE"
                    required
                    value={inputValues.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                />
                <button
                    type="submit"
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#8B4513',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        marginTop: '8px',
                        alignSelf: 'flex-end'
                    }}
                >
                    M'INSCRIRE
                </button>
            </form>
            {submittedValues && (
                <Code label="inputValues">
                    {submittedValues}
                </Code>
            )}
        </div>
    );
}
