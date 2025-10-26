import { Wallet, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/hooks/useWallet';

export const WalletButton = () => {
  const { account, balance, isConnecting, connectWallet, disconnectWallet } = useWallet();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (account) {
    return (
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-sm font-medium text-primary">{formatAddress(account)}</div>
          <div className="text-xs text-muted-foreground">{parseFloat(balance).toFixed(4)} ETH</div>
        </div>
        <Button
          onClick={disconnectWallet}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={connectWallet}
      disabled={isConnecting}
      variant="default"
      className="gap-2"
    >
      <Wallet className="h-5 w-5" />
      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
    </Button>
  );
};
