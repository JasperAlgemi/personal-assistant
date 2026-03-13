import * as openstack from "@pulumi/openstack";

export function createNetwork() {
  const network = new openstack.networking.Network("assistant-net", {
    name: "assistant-net",
    adminStateUp: true,
  });

  const subnet = new openstack.networking.Subnet("assistant-subnet", {
    name: "assistant-subnet",
    networkId: network.id,
    cidr: "10.0.1.0/24",
    ipVersion: 4,
    dnsNameservers: ["8.8.8.8", "8.8.4.4"],
  });

  const router = new openstack.networking.Router("assistant-router", {
    name: "assistant-router",
    adminStateUp: true,
    externalNetworkId: openstack.networking
      .getNetwork({ name: "external" })
      .then((n) => n.id),
  });

  new openstack.networking.RouterInterface("assistant-router-iface", {
    routerId: router.id,
    subnetId: subnet.id,
  });

  const secGroup = new openstack.networking.SecGroup("assistant-sg", {
    name: "assistant-sg",
    description: "Security group for Personal Assistant",
  });

  new openstack.networking.SecGroupRule("ssh", {
    securityGroupId: secGroup.id,
    direction: "ingress",
    ethertype: "IPv4",
    protocol: "tcp",
    portRangeMin: 22,
    portRangeMax: 22,
    remoteIpPrefix: "0.0.0.0/0",
  });

  new openstack.networking.SecGroupRule("http", {
    securityGroupId: secGroup.id,
    direction: "ingress",
    ethertype: "IPv4",
    protocol: "tcp",
    portRangeMin: 80,
    portRangeMax: 80,
    remoteIpPrefix: "0.0.0.0/0",
  });

  new openstack.networking.SecGroupRule("https", {
    securityGroupId: secGroup.id,
    direction: "ingress",
    ethertype: "IPv4",
    protocol: "tcp",
    portRangeMin: 443,
    portRangeMax: 443,
    remoteIpPrefix: "0.0.0.0/0",
  });

  return { networkId: network.id, subnet, secGroup };
}
