<p align="center">
  <img src="assets/homeops-poster.png" alt="HomeOps · Northbound Atelier，家庭网络和服务器设备" width="900">
</p>

<h1 align="center">家庭基础设施运维</h1>

<p align="center">
  <strong>一套自托管控制台，覆盖网络与主机观测、故障追踪、配置变更和本地推理。</strong><br>
  通过 Docker Compose 部署在自有服务器上。
</p>

<p align="center">
  <a href="https://northbound-atelier.github.io/homeops/">访问官网</a> · <a href="https://github.com/Northbound-Atelier">Northbound Atelier</a>
</p>

### 网络拓扑与主机遥测

通过 OpenWrt API 和 SNMPv3 查看网络设备与链路，用 Linux Agent 采集主机指标和 Docker 服务状态。接入 Proxmox VE，关联宿主机、QEMU 虚拟机、LXC 容器与虚拟网桥。

### 告警关联与故障复测

结合 Ping、DNS、TCP 和 HTTP 探测与主机指标，区分链路、解析和服务异常。重复告警去重，相关告警归入同一工单，保留探测证据、处置记录与同源复测结果。

### 变更仿真与服务部署

对比配置快照，模拟链路中断或设备下线，评估受影响的服务。OpenWrt 的 DNS/DHCP 变更经白名单校验与审批后执行，家庭服务按模板部署、更新和回滚。

### Ollama 本地推理网关

管理模型下载、切换与驻留。内网应用凭独立令牌调用流式文本推理和 Embeddings，按应用控制模型授权与配额。运维诊断可引用授权的运行手册和历史工单。
