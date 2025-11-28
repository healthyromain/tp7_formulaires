import { useState } from 'react';
import { TextField } from '../../components/text-field';
import { PasswordInput } from '../../components/password-input';
import { Code } from '../../components/code';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
//import { Calendar } from '../../components/calendar';
//J'ai laissé les codes pour la différence entre l'ex3 et ex4

const formSchema = z.object({
    firstName: z.string().min(1, 'Le prénom est requis'),
    lastName: z.string().min(1, 'Le nom est requis'),
    email: z.string().min(1, 'L\'email est requis').email('Email invalide'),
    password: z.string().min(1, 'Le mot de passe est requis')
});

type FormData = z.infer<typeof formSchema>;

// type FormData = {
//     firstName: string;
//     lastName: string;
//     email: string;
//     password: string;
// };

export function Exercice4() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema)
    });
    //const { register, handleSubmit } = useForm<FormData>();
    
    const [submittedValues, setSubmittedValues] = useState<FormData | null>(null);
    //const [date, setDate] = React.useState<Date | undefined>(new Date())

    console.log('register', register('firstName'));

    const onSubmit = (data: FormData) => {
        console.log(data);
        setSubmittedValues(data);
    };
    

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>EXERCICE 4</h2>
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <TextField
                    label="PRÉNOM"
                    required
                    error={errors.firstName?.message}
                    {...register('firstName')}
                    // {...register('firstName', { required: true })}
                />
                <TextField
                    label="NOM"
                    required
                    error={errors.lastName?.message}
                    {...register('lastName')}
                    //{...register('lastName', { required: true })}
                />
                <TextField
                    label="ADRESSE E-MAIL"
                    type="email"
                    required
                    error={errors.email?.message}
                    {...register('email')}
                    //{...register('email', { required: true })}
                />
                <PasswordInput
                    label="MOT DE PASSE"
                    required
                    error={errors.password?.message}
                    {...register('password')}
                    //{...register('password', { required: true })}
                />
                
                {/* <div>
                    <label style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>DATE DE NAISSANCE</label>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-lg border"
                    />
                </div>*/}
                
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
