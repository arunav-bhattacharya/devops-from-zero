// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ docker logs --tail 4 cloudbird": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">logs</tspan> <tspan fill=\"#3CCFE0\">--tail</tspan> 4 cloudbird",
 "$ docker inspect -f '{{.RestartCount}}' cloudbird": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">inspect</tspan> <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#E9CF5E\">'{{.RestartCount}}'</tspan> cloudbird",
 "$ docker run -d --name cloudbird \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">-d</tspan> <tspan fill=\"#3CCFE0\">--name</tspan> cloudbird \\",
 "    -m 512m --memory-swap 512m \\": "    <tspan fill=\"#3CCFE0\">-m</tspan> 512m <tspan fill=\"#3CCFE0\">--memory-swap</tspan> 512m \\",
 "    -p 8080:8080 cloudbird:2.0": "    <tspan fill=\"#3CCFE0\">-p</tspan> 8080:8080 cloudbird:2.0",
 "$ ./load.sh 300": "<tspan fill=\"#3FD36B\">./load.sh</tspan> 300",
 "$ docker ps -a": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">ps</tspan> <tspan fill=\"#3CCFE0\">-a</tspan>",
 "$ docker logs --tail 2 cloudbird": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">logs</tspan> <tspan fill=\"#3CCFE0\">--tail</tspan> 2 cloudbird",
 "$ docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">inspect</tspan> <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#E9CF5E\">'{{.State.ExitCode}} {{.State.OOMKilled}}'</tspan> cloudbird",
 "$ docker rm cloudbird": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">rm</tspan> cloudbird",
 "$ docker run --rm -m 512m cloudbird:2.0 \\": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">run</tspan> <tspan fill=\"#3CCFE0\">--rm</tspan> <tspan fill=\"#3CCFE0\">-m</tspan> 512m cloudbird:2.0 \\",
 "    java -XX:+PrintFlagsFinal -version 2&gt;/dev/null \\": "    java <tspan fill=\"#3CCFE0\">-XX:+PrintFlagsFinal</tspan> <tspan fill=\"#3CCFE0\">-version</tspan> 2&gt;<tspan fill=\"#D392F0\">/dev/null</tspan> \\",
 "    | grep ' MaxHeapSize'": "    | <tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#E9CF5E\">' MaxHeapSize'</tspan>",
 "    java -XX:MaxRAMPercentage=75 \\": "    java <tspan fill=\"#3CCFE0\">-XX:MaxRAMPercentage=75</tspan> \\",
 "    -XX:+PrintFlagsFinal -version 2&gt;/dev/null \\": "    <tspan fill=\"#3CCFE0\">-XX:+PrintFlagsFinal</tspan> <tspan fill=\"#3CCFE0\">-version</tspan> 2&gt;<tspan fill=\"#D392F0\">/dev/null</tspan> \\",
 "$ ./gradlew clean build --console=plain": "<tspan fill=\"#3FD36B\">./gradlew</tspan> clean build <tspan fill=\"#3CCFE0\">--console=plain</tspan>",
 "$ docker build -t cloudbird:2.1 .": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">build</tspan> <tspan fill=\"#3CCFE0\">-t</tspan> cloudbird:2.1 <tspan fill=\"#D392F0\" text-decoration=\"underline\">.</tspan>",
 "    -p 8080:8080 cloudbird:2.1": "    <tspan fill=\"#3CCFE0\">-p</tspan> 8080:8080 cloudbird:2.1",
 "$ docker ps": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">ps</tspan>",
 "$ docker logs cloudbird | grep 500": "<tspan fill=\"#3FD36B\">docker</tspan> <tspan fill=\"#E9CF5E\">logs</tspan> cloudbird | <tspan fill=\"#3FD36B\">grep</tspan> 500"
});
