#!/usr/bin/env sh

find '/usr/share/nginx/html' -name '*.js' -exec sed -i -e 's,API_BASE_URL,'"$API_BASE_URL"',g' {} \;
find '/usr/share/nginx/html' -name '*.js' -exec sed -i -e 's,MOBILE_APK_URL,'"$MOBILE_APK_URL"',g' {} \;
nginx -g "daemon off;"
