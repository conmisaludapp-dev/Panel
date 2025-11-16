import { prisma } from "../src/client";


async function main() {
    try {
        // Create
        const user: any = await prisma.user.create({
            data: {
                email: 'admin@conmisalud.cl',
                password: 'ContraseñaMuyFuerte999!',
                name: 'Admin System',
                rut: '99.999.999-9',
                birthdate: '1945-12-11T00:00:00.000Z',
                gender: 'Masculino',
                cellphone: '9 7856 5312',
                active: true,
                role: 'ADMIN',
                doctor: {
                    create: {
                        verified: true,
                        specialty: 'Admin System',
                        experience: '1000 años'
                    }
                }
            }
        });;

        console.log(`User created:\n${{ user }}`);
    } catch (error) {
        console.error('Error seeding doctors:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });