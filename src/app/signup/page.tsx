import Link from 'next/link';
import { SignupForm } from '@/components/signup-form';
import { LoveVaultIcon } from '@/components/icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
             <div className="flex justify-center items-center mb-4">
              <LoveVaultIcon className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">Create Your Space</CardTitle>
            <CardDescription>Join LoveVault with your partner</CardDescription>
          </CardHeader>
          <CardContent>
            <SignupForm />
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
