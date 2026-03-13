import * as pulumi from "@pulumi/pulumi";
import { createNetwork } from "./network";
import { createVm } from "./vm";
import { getCloudInit } from "./docker-setup";

const config = new pulumi.Config();
const vmFlavor = config.require("vmFlavor");
const vmImage = config.require("vmImage");
const sshKeyName = config.require("sshKeyName");
const dbPassword = config.requireSecret("dbPassword");

const { networkId, subnet, secGroup } = createNetwork();
const userData = getCloudInit(dbPassword);

const { instance, floatingIp } = createVm({
  networkId,
  subnetId: subnet.id,
  secGroup,
  userData,
  flavor: vmFlavor,
  imageName: vmImage,
  sshKeyName,
});

export const vmId = instance.id;
export const publicIp = floatingIp.address;
