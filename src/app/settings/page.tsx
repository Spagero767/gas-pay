import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function SettingsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Fee Abstraction</CardTitle>
          <CardDescription>
            Configure how users pay for gas fees, or how they are sponsored.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid gap-2">
              <Label className="text-lg font-semibold">Payment Method</Label>
              <RadioGroup defaultValue="user-pays-stablecoin" className="mt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="user-pays-stablecoin" id="r1" />
                  <Label htmlFor="r1">User pays with stablecoin (USDC, DAI)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="app-sponsors" id="r2" />
                  <Label htmlFor="r2">Application sponsors the fee</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="credit-card" id="r3" />
                  <Label htmlFor="r3">User pays with credit card (via partner)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid gap-2">
                <Label className="text-lg font-semibold" htmlFor="fee-percentage">Custom Fee Structure</Label>
                <p className="text-sm text-muted-foreground">Optionally add a percentage-based service fee on top of the gas cost.</p>
                <Input id="fee-percentage" type="number" placeholder="e.g., 0.5" className="max-w-xs" />
            </div>
          </form>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button>Save Settings</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
