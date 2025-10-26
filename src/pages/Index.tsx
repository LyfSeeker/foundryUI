import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WalletButton } from '@/components/WalletButton';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/hooks/useWallet';
import { toast } from '@/hooks/use-toast';
import logo from '@/assets/foundra-logo.png';
import heroBg from '@/assets/hero-bg.png';

const Index = () => {
  const navigate = useNavigate();
  const { account } = useWallet();

  const handleEnterApp = () => {
    if (!account) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to enter the app",
        variant: "destructive",
      });
      return;
    }
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/90 to-background" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Foundra" className="h-12 w-12" />
              <h1 className="text-2xl font-orbitron font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent tracking-wider">
                FOUNDRA
              </h1>
            </div>
            <WalletButton />
          </nav>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12 md:py-20">
          <div className="flex flex-col items-center justify-center space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6 max-w-4xl">
              <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent leading-tight">
                Project Funding Platform
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                Provide liquidity, earn project tokens through secure vesting, and participate in the future of decentralized finance
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                <Button 
                  onClick={handleEnterApp}
                  size="sm"
                  className="relative gap-2 text-sm px-6 py-2 h-auto font-semibold overflow-hidden group shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all duration-300"
                >
                  <span className="relative z-10">Enter the App</span>
                  <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
              </div>

              <p className="text-sm text-muted-foreground/80">
                Connect your wallet inside to start providing liquidity
              </p>
            </div>

            {/* How It Works */}
            <div className="w-full max-w-5xl mt-16">
              <h3 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                How It Works
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="relative p-8 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                  <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    1
                  </div>
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold mb-3 text-center">Deposit Funds</h4>
                  <p className="text-sm text-muted-foreground text-center">
                    Connect your wallet and deposit ETH to provide liquidity to the protocol
                  </p>
                </div>

                <div className="relative p-8 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                  <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    2
                  </div>
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold mb-3 text-center">Vesting Period</h4>
                  <p className="text-sm text-muted-foreground text-center">
                    Your funds are locked securely for a specified period while earning rewards
                  </p>
                </div>

                <div className="relative p-8 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                  <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    3
                  </div>
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 mx-auto">
                    <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold mb-3 text-center">Receive Tokens</h4>
                  <p className="text-sm text-muted-foreground text-center">
                    Get project tokens as rewards and withdraw your funds after vesting
                  </p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl w-full">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Secure</h3>
                <p className="text-sm text-muted-foreground">
                  Smart contracts ensure both parties' funds remain safe throughout the vesting period
                </p>
              </div>

              <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Transparent</h3>
                <p className="text-sm text-muted-foreground">
                  All transactions are visible on-chain with complete transparency
                </p>
              </div>

              <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Decentralized</h3>
                <p className="text-sm text-muted-foreground">
                  No intermediaries or central authority controlling your assets
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 mt-12">
          <div className="text-center text-sm text-muted-foreground">
            <p>Built on Ethereum Sepolia Testnet</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
