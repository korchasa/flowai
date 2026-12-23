from bin3 import m
import re
i=m.find(b'function VDn(')
print(m[i-900:i+900].decode('utf8','replace'))
for p in (b'function lon(',b'function gnt('):
    i=m.find(p);print('##',m[i:i+500].decode('utf8','replace'))
