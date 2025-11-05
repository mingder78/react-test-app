import { useMyThing } from "@yourorg/my-react-lib";

export function Counter() {
  const { count, inc } = useMyThing();
  return (
    <div>
      <div data-testid="count">{count}</div>
      <button onClick={inc}>+1</button>
    </div>
  );
}
