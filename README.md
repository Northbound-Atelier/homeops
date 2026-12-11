<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;height=206&amp;color=0:121E32,50:234762,100:126F68&amp;text=HomeOps&amp;fontColor=F4FAFF&amp;fontSize=78&amp;fontAlignY=43&amp;desc=Northbound%20Atelier&amp;descSize=18&amp;descAlignY=63" alt="HomeOps · Northbound Atelier" width="854">
</p>

<h1 align="center">家里的网络、服务器和本地 AI，一个面板管理</h1>

<p align="center">
  HomeOps 装在自家的服务器上。打开面板，就能看到路由器、Mesh 节点、NAS 和虚拟机的运行状态。
</p>

<p align="center">
  <a href="#nas-变慢时怎么查">NAS 变慢时怎么查</a> &nbsp;·&nbsp; <a href="#功能一览">功能一览</a>
</p>

## NAS 变慢时怎么查

**NAS 里的文件半天才打开。** 在 HomeOps 里对照网络延迟、丢包和磁盘负载，看看该从哪边查起。处理后用原来的条件再测一次，结果留在工单里。

```mermaid
flowchart LR
    accTitle: NAS 文件打开慢时的排查路径
    accDescr: 对照网络延迟、丢包与磁盘负载，处理后按原条件复测。
    slow["NAS 文件打开慢"] --> network["看延迟和丢包"]
    slow --> storage["看磁盘负载"]
    network --> retest["处理后复测"]
    storage --> retest
    classDef stage fill:#17334A,stroke:#28556D,color:#F4FAFF;
    classDef observation fill:#E2F3F0,stroke:#6EABA0,color:#183B3A;
    class slow,retest stage;
    class network,storage observation;
```

## 功能一览

| 功能 | 在 HomeOps 里能做什么 |
| --- | --- |
| **家庭网络** | 在图上看路由器、Mesh 节点和设备怎么连。回看延迟和丢包，检查域名能不能解析、服务能不能连上。 |
| **服务器与虚拟机** | 查看 NAS 和服务器的 CPU、内存、磁盘用量及 Docker 服务状态。接入 Proxmox VE 后，可查看宿主机、虚拟机、LXC 容器和存储池。 |
| **告警与排障** | 合并重复告警，在一张工单里记下探测结果、处理经过和复测结果。 |
| **配置与服务** | 对比配置快照，模拟链路断开或设备下线，查看可能受影响的服务。经审批后按模板部署或更新服务，更新失败时可回退。 |
| **本地 AI** | 接入 Ollama，下载和切换模型。授权应用在内网调用模型，排障时用模型梳理监控记录和历史工单。 |
