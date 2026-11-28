export default function handler(req, res) {
  const userKey = (req.query.key || 'Z4SINCE').replace(/\.bpf$\vert{}\.json$/i, '').trim() || 'Z4SINCE';

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `inline; filename="${userKey}.json"`);
  res.setHeader('Access-Control-Allow-Origin', '*');

  const config = {
    "remarks": userKey,
    "log": {
      "level": "warn",
      "timestamp": true
    },
    "dns": {
      "servers": [
        {
          "type": "local",
          "tag": "local"
        }
      ],
      "final": "local",
      "strategy": "ipv4_only"
    },
    "inbounds": [
      {
        "type": "tun",
        "tag": "tun-in",
        "address": [
          "172.19.0.1/30",
          "fdfe:dcba:9876::1/126"
        ],
        "auto_route": true,
        "stack": "gvisor",
        "endpoint_independent_nat": true,
        "mtu": 1380,
        "dns_mode": "hijack",
        "route_exclude_address": [
          "10.0.0.0/8",
          "100.64.0.0/10",
          "169.254.0.0/16",
          "172.16.0.0/12",
          "192.168.0.0/16",
          "224.0.0.0/4",
          "255.255.255.255/32"
        ]
      }
    ],
    "outbounds": [
      {
        "type": "direct",
        "tag": "direct"
      }
    ],
    "route": {
      "auto_detect_interface": true,
      "rules": [
        {
          "protocol": "dns",
          "action": "hijack-dns"
        },
        {
          "action": "sniff",
          "sniffer": [
            "http",
            "tls",
            "quic"
          ],
          "timeout": "1.5s"
        },
        {
          "ip_is_private": true,
          "action": "route",
          "outbound": "direct"
        }
      ],
      "final": "direct"
    },
    "experimental": {
      "cache_file": {
        "enabled": true
      }
    }
  };

  res.status(200).json(config);
}
