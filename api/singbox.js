{
  "log": {
    "level": "warn",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "type": "udp",
        "tag": "cloudflare",
        "server": "1.1.1.1",
        "server_port": 53
      },
      {
        "type": "local",
        "tag": "local"
      }
    ],
    "rules": [
      {
        "domain": [
          "login.common.freefiremobile.com",
          "client.common.freefiremobile.com",
          "version.common.freefiremobile.com",
          "auth.garena.com",
          "accounts.google.com",
          "accounts.youtube.com",
          "oauth2.googleapis.com",
          "oauthaccountmanager.googleapis.com",
          "facebook.com",
          "graph.facebook.com"
        ],
        "action": "route",
        "server": "local"
      },
      {
        "domain_suffix": [
          "googleapis.com",
          "gstatic.com",
          "googleusercontent.com",
          "fbcdn.net"
        ],
        "action": "route",
        "server": "local"
      },
      {
        "domain": [
          "client.ind.freefiremobile.com",
          "client.advance.freefiremobile.com",
          "ff.garena.com",
          "ff.garena.vn"
        ],
        "action": "reject",
        "method": "default",
        "no_drop": true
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
      "strict_route": true,
      "stack": "mixed",
      "dns_mode": "hijack",
      "route_exclude_address": [
        "10.0.0.0/8",
        "100.64.0.0/10",
        "127.0.0.0/8",
        "169.254.0.0/16",
        "172.16.0.0/12",
        "192.0.0.0/24",
        "192.0.2.0/24",
        "192.88.99.0/24",
        "192.168.0.0/16",
        "198.18.0.0/15",
        "198.51.100.0/24",
        "203.0.113.0/24",
        "224.0.0.0/4",
        "239.255.255.250/32",
        "255.255.255.255/32"
      ]
    }
  ],
  "outbounds": [
    {
      "type": "direct",
      "tag": "direct"
    },
    {
      "type": "block",
      "tag": "block"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "default_domain_resolver": "local",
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
          "quic",
          "stun"
        ],
        "timeout": "500ms"
      },
      {
        "domain": [
          "login.common.freefiremobile.com",
          "client.common.freefiremobile.com",
          "version.common.freefiremobile.com",
          "auth.garena.com",
          "accounts.google.com",
          "accounts.youtube.com",
          "oauth2.googleapis.com",
          "oauthaccountmanager.googleapis.com",
          "facebook.com",
          "graph.facebook.com"
        ],
        "action": "route",
        "outbound": "direct"
      },
      {
        "domain_suffix": [
          "googleapis.com",
          "gstatic.com",
          "googleusercontent.com",
          "fbcdn.net"
        ],
        "action": "route",
        "outbound": "direct"
      },
      {
        "domain": [
          "dl.cdn.freefiremobile.com",
          "dl.dir.freefiremobile.com",
          "dl.aw.freefiremobile.com",
          "dl.castle.freefiremobile.com",
          "dl.ctl.freefiremobile.com",
          "dl.ctlin.freefiremobile.com",
          "dl.cvs.freefiremobile.com",
          "dl.gmc.freefiremobile.com",
          "dl.gcp.freefiremobile.com",
          "dl.hw.freefiremobile.com",
          "dl.ks.freefiremobile.com",
          "cdn.garenanow.com",
          "dl.garenanow.com",
          "cdn.gxx.garenanow.com",
          "dl.hdltw.garenanow.com"
        ],
        "action": "route",
        "outbound": "direct"
      },
      {
        "domain": [
          "com.dts.freefireth",
          "com.dts.freefireth.unitywebviewactivity",
          "com.garenanow",
          "com.garenanow.grtc.dr.ff",
          "ffguide.garena",
          "freefire.diamond.170"
        ],
        "domain_suffix": [
          "account.test.garena.com",
          "admin.cloudctrl.cros.garena.com",
          "admin.data.garenanow.com",
          "adv.gin.freefiremobile.com",
          "af.datacollector.sea.data.garenanow.com",
          "antibancheat.garena.com",
          "anticheat.garena.com",
          "anticheatexpert.com",
          "antihack.staging.vn.gametech.garenanow.com",
          "aovcloud.garena.com",
          "api.data.garenanow.com",
          "api.mochaplatform.staging.ind.data.garenanow.com",
          "asia.cschannel.anticheatexpert.com",
          "ban.garena.com",
          "blackcloud.web.test.freefiremobile.com",
          "bugly-aos.cros.garena.com",
          "bugly-ios.cros.garena.com",
          "cloud2.gsdk.proximabeta.com",
          "console.intl.anticheatexpert.com",
          "court.anticheatexpert.com",
          "crashreportv3.garenanow.com",
          "creditappeal.ind.freefiremobile.com",
          "creditappeal.sea.freefiremobile.com",
          "cschannel.anticheatexpert.com",
          "csoversea.castle.freefiremobile.com",
          "ctp.anticheatexpert.com",
          "dashboard.web.test.freefiremobile.com",
          "defender.anticheatexpert.com",
          "defender1.anticheatexpert.com",
          "downcloud.anticheatexpert.com",
          "downintl.anticheatexpert.com",
          "ff.co.id",
          "ffarena.championship.garena.com",
          "ffcommunity.web.test.freefiremobile.com",
          "ffguide.garena.com",
          "ffpl.garena.com",
          "ffsupport.garena.com",
          "gac.garenanow.com",
          "gameguardian.net",
          "gamesecurity.garenanow.com",
          "gamesecurity.sea.freefiremobile.com",
          "gamesecurity.us.freefiremobile.com",
          "garenaapp.garenanow.com",
          "gopapi.io",
          "gsdk.proximabeta.com",
          "hacker.us.freefiremobile.com",
          "hotro.ff.garena.vn",
          "idconfig.gloud.qq.com",
          "idata.cros.garena.com",
          "idevent.ggblueshark.com",
          "influencer-tracking.ff.garena.vn",
          "inner.downcloud.anticheatexpert.com",
          "intl.acekeeper.anticheatexpert.com",
          "intltest.acekeeper.anticheatexpert.com",
          "kelly-photo-service.staging.vn.gametech.garenanow.com",
          "login.auth.anticheatexpert.com",
          "monitor.in.test.gop.garenanow.com",
          "msdk.cros.garena.com",
          "my.backup.vthl.garena.vn",
          "nj.cschannel.anticheatexpert.com",
          "origin-videotw.gxx.garenanow.com",
          "portscan.noc.garena.com",
          "proximabeta.com",
          "quandoan.ff.garena.vn",
          "rankguide.freefireindiamobile.com",
          "rankguide.sea.freefiremobile.com",
          "rankguide.us.freefiremobile.com",
          "rankguide.web.test.freefiremobile.com",
          "relaunch.web.test.freefiremobile.com",
          "report.garena.com",
          "sdk.garena.com",
          "security.garena.com",
          "security.garena.vn",
          "securitymanage.web.test.freefiremobile.com",
          "sg.appinfo.garenanow.com",
          "shell-bk.intl.anticheatexpert.com",
          "shell.intl.anticheatexpert.com",
          "squadpass.sea.garena.vn",
          "sss.security.garenanow.com",
          "test-admin.daoju.cros.garena.com",
          "test-deploy-sh.web.test.freefiremobile.com",
          "test.apiadmin.garenanow.com",
          "test.app.sgp.ibox.anticheatexpert.com",
          "test.appgz.ibox.anticheatexpert.com",
          "test.castle.api.freefiremobile.com",
          "test.downcloud.anticheatexpert.com",
          "test.downintl.anticheatexpert.com",
          "test.inner.downcloud.anticheatexpert.com",
          "testadmin.data.garenanow.com",
          "testappinfo.garenanow.com",
          "testgameservice.garena.com",
          "tqos.anticheatexpert.com",
          "transify.web.test.freefiremobile.com",
          "ucl.fconline.garena.vn",
          "us.cloud.anticheatexpert.com",
          "us.console.cloud.anticheatexpert.com",
          "us.console.intl.anticheatexpert.com",
          "user.data.garena.com",
          "vault.security.garenanow.com",
          "vnevent.ggblueshark.com",
          "www.anticheat.garena.com",
          "yomost.ff.garena.vn"
        ],
        "action": "reject",
        "method": "default",
        "no_drop": true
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
      "enabled": true,
      "path": "cache.db"
    }
  }
}
