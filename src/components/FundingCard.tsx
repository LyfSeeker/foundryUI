import { useState, useEffect } from 'react';
import { ArrowUpCircle, ArrowDownCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useWallet } from '@/hooks/useWallet';
import { toast } from '@/hooks/use-toast';
import { parseEther } from 'ethers';

const MINIMUM_USD = 50;

export const FundingCard = () => {
  const { account, provider } = useWallet();
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [ethPrice, setEthPrice] = useState<number | null>(null);
  const [isPriceFetching, setIsPriceFetching] = useState(true);

  // Fetch ETH price from CoinGecko API
  useEffect(() => {
    const fetchEthPrice = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd'
        );
        const data = await response.json();
        setEthPrice(data.ethereum.usd);
      } catch (error) {
        console.error('Error fetching ETH price:', error);
        toast({
          title: "Price Fetch Failed",
          description: "Could not fetch current ETH price. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsPriceFetching(false);
      }
    };

    fetchEthPrice();
    // Refresh price every 30 seconds
    const interval = setInterval(fetchEthPrice, 30000);
    return () => clearInterval(interval);
  }, []);

  // Calculate USD value of entered amount
  const usdValue = amount && ethPrice ? parseFloat(amount) * ethPrice : 0;
  const minimumEth = ethPrice ? MINIMUM_USD / ethPrice : 0;

  const handleFund = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0",
        variant: "destructive",
      });
      return;
    }

    // Check minimum USD value
    if (ethPrice && usdValue < MINIMUM_USD) {
      toast({
        title: "Amount Too Low",
        description: `Minimum funding amount is $${MINIMUM_USD} USD (approximately ${minimumEth.toFixed(4)} ETH at current price)`,
        variant: "destructive",
      });
      return;
    }

    if (!provider || !account) return;

    setIsLoading(true);
    try {
      const signer = await provider.getSigner();
      
      // Simple fund transaction to self (you can replace with your contract address)
      const tx = await signer.sendTransaction({
        to: account,
        value: parseEther(amount),
      });

      toast({
        title: "Transaction Submitted",
        description: "Waiting for confirmation...",
      });

      await tx.wait();

      toast({
        title: "Fund Successful",
        description: `Successfully funded ${amount} ETH`,
      });

      setAmount('');
    } catch (error: any) {
      console.error('Fund error:', error);
      toast({
        title: "Transaction Failed",
        description: error.message || "Failed to fund",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount greater than 0",
        variant: "destructive",
      });
      return;
    }

    if (!provider || !account) return;

    setIsLoading(true);
    try {
      const signer = await provider.getSigner();
      
      // Simple withdraw transaction (you can replace with your contract logic)
      const tx = await signer.sendTransaction({
        to: account,
        value: parseEther(amount),
      });

      toast({
        title: "Transaction Submitted",
        description: "Waiting for confirmation...",
      });

      await tx.wait();

      toast({
        title: "Withdrawal Successful",
        description: `Successfully withdrew ${amount} ETH`,
      });

      setAmount('');
    } catch (error: any) {
      console.error('Withdraw error:', error);
      toast({
        title: "Transaction Failed",
        description: error.message || "Failed to withdraw",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled = !account || isLoading;

  return (
    <Card className="w-full max-w-md backdrop-blur-sm bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Manage Funds
        </CardTitle>
        <CardDescription>
          {account ? 'Enter amount in ETH' : 'Connect your wallet to continue'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm font-medium">
            Amount (ETH)
          </Label>
          <Input
            id="amount"
            type="number"
            step="0.001"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isDisabled}
            className="text-lg font-medium"
          />
          {/* Minimum requirement note */}
          <p className="text-xs text-muted-foreground">
            Minimum: ${MINIMUM_USD} USD worth of ETH
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={handleFund}
            disabled={isDisabled}
            className="gap-2 h-12"
            variant="default"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <ArrowUpCircle className="h-5 w-5" />
            )}
            Fund
          </Button>

          <Button
            onClick={handleWithdraw}
            disabled={isDisabled}
            className="gap-2 h-12"
            variant="secondary"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <ArrowDownCircle className="h-5 w-5" />
            )}
            Withdraw
          </Button>
        </div>

        {!account && (
          <p className="text-sm text-muted-foreground text-center pt-2">
            Please connect your wallet to access funding features
          </p>
        )}
      </CardContent>
    </Card>
  );
};
