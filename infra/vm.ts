import * as openstack from "@pulumi/openstack";
import * as pulumi from "@pulumi/pulumi";

interface VmArgs {
  networkId: pulumi.Output<string>;
  subnetId: pulumi.Output<string>;
  secGroup: openstack.networking.SecGroup;
  userData: pulumi.Output<string>;
  flavor: string;
  imageName: string;
  sshKeyName: string;
}

export function createVm(args: VmArgs) {
  // Create an explicit port so we can reliably attach the floating IP
  const port = new openstack.networking.Port("assistant-port", {
    name: "assistant-port",
    networkId: args.networkId,
    fixedIps: [{ subnetId: args.subnetId }],
    securityGroupIds: [args.secGroup.id],
    adminStateUp: true,
  });

  const instance = new openstack.compute.Instance("assistant-vm", {
    name: "assistant-vm",
    flavorName: args.flavor,
    imageName: args.imageName,
    keyPair: args.sshKeyName,
    userData: args.userData,
    networks: [{ port: port.id }],
  });

  const floatingIp = new openstack.networking.FloatingIp("assistant-fip", {
    pool: "external",
  });

  new openstack.networking.FloatingIpAssociate("assistant-fip-assoc", {
    floatingIp: floatingIp.address,
    portId: port.id,
  });

  return { instance, floatingIp };
}
