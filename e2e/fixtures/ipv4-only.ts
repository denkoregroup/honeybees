// Next's test proxy listens on "::", which throws EAFNOSUPPORT on a Linux kernel without IPv6 (some
// agent sandboxes). There, and only there, listen on the IPv4 loopback instead.
import { existsSync } from "node:fs"
import { Server } from "node:net"

if (process.platform === "linux" && !existsSync("/proc/net/if_inet6")) {
  const listen = Server.prototype.listen as (this: Server, ...args: unknown[]) => Server
  Server.prototype.listen = function (this: Server, ...args: unknown[]) {
    return listen.apply(this, args.map((arg) => (arg === "::" ? "127.0.0.1" : arg)))
  }
}
