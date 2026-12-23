from rel import rows
import collections
n=collections.Counter(r['s']['rep'] for r in rows if r['t']=='surface-scout');print(n)
