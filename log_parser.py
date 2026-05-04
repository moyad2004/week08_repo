import re  # regex thing, saw it on stackoverflow
# No idea why I need this line but the tutorial had it
from datetime import datetime  

# okay so I'm making a function that parses logs
# a function is like... a reusable block right? I think

def parse_log(log_line):

    result = {}  # empty dict thingy to store stuff

    result["raw"] = log_line  # save the whole line first just in case

    # okay trying to grab the IP address
    # I copied this regex from stackoverflow, no clue how it works
    ip_pattern = "(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})"
    ips = re.findall(ip_pattern, log_line)

    if len(ips) > 0:
        result["source_ip"] = ips[0]  # first ip = source i think?
    if len(ips) > 1:
        result["destination_ip"] = ips[1]  # second one = destination??
    if len(ips) == 0:
        result["source_ip"] = "unknown"
        result["destination_ip"] = "unknown"

    # severity checker... very basic lol
    if "CRITICAL" in log_line:
        result["severity"] = "critical"
    if "ERROR" in log_line:
        result["severity"] = "error"
    if "WARNING" in log_line:
        result["severity"] = "warning"
    if "INFO" in log_line:
        result["severity"] = "info"
    if "CRITICAL" not in log_line and "ERROR" not in log_line and "WARNING" not in log_line and "INFO" not in log_line:
        result["severity"] = "unknown"  # default i guess

    return result
