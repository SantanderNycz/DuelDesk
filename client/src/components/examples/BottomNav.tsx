import BottomNav from '../BottomNav';
import { Route, Switch } from 'wouter';

export default function BottomNavExample() {
  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <Switch>
          <Route path="/">
            <h1 className="text-3xl font-bold">Swipe Page</h1>
          </Route>
          <Route path="/matches">
            <h1 className="text-3xl font-bold">Matches Page</h1>
          </Route>
          <Route path="/chat">
            <h1 className="text-3xl font-bold">Chat Page</h1>
          </Route>
          <Route path="/leaderboard">
            <h1 className="text-3xl font-bold">Leaderboard Page</h1>
          </Route>
          <Route path="/profile">
            <h1 className="text-3xl font-bold">Profile Page</h1>
          </Route>
        </Switch>
      </div>
      <BottomNav />
    </div>
  );
}
