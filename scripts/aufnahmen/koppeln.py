import sys,api
from texte import t
api.login(); r=api.call("POST","/devices/pair/approve",{"user_code":sys.argv[1],"name":t("Wohnzimmer","Living room","Salón")})
print(r); sys.exit("ERR" in (r or {}))
