import { useState } from 'react';
import { ArrowUpCircle, ArrowDownCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useWallet } from '@/hooks/useWallet';
import { toast } from '@/hooks/use-toast';
import { parseEther } from 'ethers';

export const FundingCard = () => {
  const { account, provider } = useWallet();
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFund = async () => {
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
