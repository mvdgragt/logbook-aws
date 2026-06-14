import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const loginSchema = z.object({
    username: z.string().min(1, 'Användarnamn är obligatoriskt'),
    password: z.string().min(1, 'Lösenord är obligatoriskt'),
})

type LoginForm = z.infer<typeof loginSchema>

export const Route = createFileRoute('/login')({
    component: LoginPage,
})

function LoginPage() {
    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = async (data: LoginForm) => {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })

        if (res.ok) {
            const { token, username } = await res.json()
            localStorage.setItem('token', token)
            localStorage.setItem('username', username)
            navigate({ to: '/cars' })
        } else {
            alert('Fel användarnamn eller lösenord')
        }
    }

    return (
        <div className="auth-page">
            <h2>Logga in</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-fields">
                    <input {...register('username')} placeholder="Användarnamn" />
                    {errors.username && <span className="field-error">{errors.username.message}</span>}

                    <input type="password" {...register('password')} placeholder="Lösenord" />
                    {errors.password && <span className="field-error">{errors.password.message}</span>}

                    <button type="submit" className="btn btn-primary">Logga in</button>
                    <a href="/register" className="auth-link">Inget konto? Registrera dig</a>
                </div>
            </form>
        </div>
    )
}