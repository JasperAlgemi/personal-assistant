import * as openstack from "@pulumi/openstack";
import * as pulumi from "@pulumi/pulumi";

interface VmArgs {
  network: openstack.networking.Network;
  secGroup: openstack.networking.SecGroup;
  userData: pulumi.Output<string>;
  flavor: string;
  imageName: string;
  sshKeyName: string;
}

export function createVm(args: VmArgs) {
  const instance = new openstack.compute.Instance("assistant-vm", {
    name: "assistant-vm",
    flavorName: args.flavor,
    imageName: args.imageName,
    keyPair: args.sshKeyName,
    securityGroups: [args.secGroup.name],
    userData: args.userData,
    networks: [{ uuid: args.network.id }],
  });

  const floatingIp = new openstack.networking.FloatingIp("assistant-fip", {
    pool: "external",
  });

  new openstack.compute.FloatingIpAssociate("assistant-fip-assoc", {
    instanceId: instance.id,
    floatingIp: floatingIp.address,
  });

  return { instance, floatingIp };
}
