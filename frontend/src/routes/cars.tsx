import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import * as ApiModule from '../lib/api'
const carApi = ApiModule.carApi
type CarType = ApiModule.Car

const carSchema = z.object({
    make: z.string().min(1, 'Märke är obligatoriskt'),
    model: z.string().min(1, 'Modell är obligatoriskt'),
    licensePlate: z.string().min(2, 'Registreringsnummer är obligatoriskt'),
})

type CarForm = z.infer<typeof carSchema>

export const Route = createFileRoute('/cars')({
    component: CarsPage,
})

function CarsPage() {
    const queryClient = useQueryClient()

    const { data: cars, isLoading } = useQuery({
        queryKey: ['cars'],
        queryFn: carApi.getAll,
    })

    const createMutation = useMutation({
        mutationFn: carApi.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cars'] })
            reset()
        },
    })

    const deleteMutation = useMutation({
        mutationFn: carApi.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cars'] })
        },
    })

    const { register, handleSubmit, reset, formState: { errors } } = useForm<CarForm>({
        resolver: zodResolver(carSchema),
    })

    const onSubmit = (data: CarForm) => {
        createMutation.mutate(data)
    }

    if (isLoading) return <p>Laddar...</p>

    return (
        <div>
            <h2>Bilar</h2>

            <div className="form-section">
                <h3>Lägg till bil</h3>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-fields">
                        <input {...register('make')} placeholder="Märke (t.ex. Volvo)" />
                        {errors.make && <span className="field-error">{errors.make.message}</span>}

                        <input {...register('model')} placeholder="Modell (t.ex. V70)" />
                        {errors.model && <span className="field-error">{errors.model.message}</span>}

                        <input {...register('licensePlate')} placeholder="Reg.nr (t.ex. ABC123)" />
                        {errors.licensePlate && <span className="field-error">{errors.licensePlate.message}</span>}

                        <button type="submit" className="btn btn-primary" disabled={createMutation.isPending}>
                            {createMutation.isPending ? 'Sparar...' : 'Lägg till bil'}
                        </button>
                    </div>
                </form>
            </div>

            <p className="section-title">Bilar ({cars?.length ?? 0})</p>
            {cars?.length === 0 && <p>Inga bilar tillagda än.</p>}
            <ul className="card-list">
                {cars?.map((car: CarType) => (
                    <li key={car.id} className="card-item">
                        <span className="card-item-text">
                            <strong>{car.make} {car.model}</strong>
                            <br />
                            {car.licensePlate}
                        </span>
                        <button
                            className="btn-ghost-danger"
                            onClick={() => car.id && deleteMutation.mutate(car.id)}
                            aria-label="Ta bort"
                        >
                            Ta bort
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
