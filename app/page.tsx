import Image from 'next/image';

export default function Home() {
    return (
        <div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
            <main className='flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
                <h1 className='text-3xl font-bold leading-tight tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-4xl'>Hey Cloud!</h1>
                <p className='mt-4 text-zinc-600 dark:text-zinc-400'>Welcome to the Hey Cloud! Next.js app.</p>
            </main>
        </div>
    );
}
