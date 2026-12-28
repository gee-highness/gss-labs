// NSC-style practice questions (Grade 12 Life Sciences style): marks, command words, marking guidelines.
// All questions are original, written for Genome Lab; they are NOT past-paper questions. Check your own teacher's guidance for the exact exam format.
// Part types: mc (one mark, auto-marked), term (one-word answer, 1 mark), w (written; one mark per marking point, "any N" via m).
(function () {
  const MC = (q, o, a, why) => ({ t: 'mc', q, o, a, m: 1, g: [why] });
  const TERM = (q, ans) => ({ t: 'term', q, g: [ans], m: 1 });
  const W = (q, g, m) => ({ t: 'w', q, g, m: m || g.length });
  window.GL_NSC = [
    { id: 'g10-1', grade: '10', topic: WORDS['genome.598'], title: WORDS['genome.1676'], intro: WORDS['genome.1677'], parts: [
      W(WORDS['genome.1678'], ['starch', 'protein'], 2),
      TERM(WORDS['genome.1679'], WORDS['genome.1680']),
      W(WORDS['genome.1681'], [WORDS['genome.1682'], 'transport', WORDS['genome.1683'], 'a reactant'], 2)] },
    { id: 'g10-2', grade: '10', topic: 'Cells', title: WORDS['genome.1684'], intro: WORDS['genome.1685'], parts: [
      W(WORDS['genome.1686'], [WORDS['genome.124'], WORDS['genome.1687']], 2),
      TERM(WORDS['genome.1688'], 'Mitochondrion'),
      W(WORDS['genome.1689'], ['40 ÷ 400 = 0.1 mm', '= 100 µm'], 2)] },
    { id: 'g10-3', grade: '10', topic: 'Mitosis', title: WORDS['genome.1690'], intro: WORDS['genome.1691'], parts: [
      TERM(WORDS['genome.1692'], 'Metaphase'),
      W(WORDS['genome.1693'], ['growth', 'repair', WORDS['genome.1694'], WORDS['genome.1695']], 2),
      W(WORDS['genome.1696'], [WORDS['genome.1697'], WORDS['genome.1698']], 2)] },
    { id: 'g10-4', grade: '10', topic: WORDS['genome.1699'], title: 'Tissues', intro: WORDS['genome.1700'], parts: [
      TERM(WORDS['genome.1701'], 'Xylem'),
      TERM(WORDS['genome.1702'], WORDS['genome.1703']),
      W(WORDS['genome.1704'], [WORDS['genome.1705'], WORDS['genome.1706'], WORDS['genome.1707']], 3)] },
    { id: 'g10-5', grade: '10', topic: 'Leaf', title: WORDS['genome.1708'], intro: WORDS['genome.1709'], parts: [
      TERM(WORDS['genome.1710'], WORDS['genome.1711']),
      W(WORDS['genome.1712'], [WORDS['genome.1713'], WORDS['genome.1714'], WORDS['genome.1715']], 2),
      W(WORDS['genome.1716'], [WORDS['genome.1717'], WORDS['genome.1718']], 2)] },
    { id: 'g10-6', grade: '10', topic: WORDS['genome.1719'], title: WORDS['genome.1720'], intro: WORDS['genome.1721'], parts: [
      W(WORDS['genome.1722'], [WORDS['genome.1723'], WORDS['genome.1724']], 2),
      W(WORDS['genome.1725'], [WORDS['genome.1726'], WORDS['genome.1727']], 2),
      TERM(WORDS['genome.1728'], 'Phloem')] },
    { id: 'g10-7', grade: '10', topic: WORDS['genome.1729'], title: WORDS['genome.1730'], intro: WORDS['genome.1731'], parts: [
      TERM(WORDS['genome.1732'], 'Biceps'),
      W(WORDS['genome.1733'], [WORDS['genome.1734'], WORDS['genome.1735']], 2),
      W(WORDS['genome.1736'], [WORDS['genome.1737'], WORDS['genome.1738']], 2)] },
    { id: 'g10-8', grade: '10', topic: WORDS['genome.1739'], title: WORDS['genome.1740'], intro: WORDS['genome.1741'], parts: [
      TERM(WORDS['genome.1742'], WORDS['genome.1743']),
      W(WORDS['genome.1744'], [WORDS['genome.1745'], WORDS['genome.1746']], 2),
      W(WORDS['genome.1747'], [WORDS['genome.1748'], WORDS['genome.1749'], WORDS['genome.1750'], WORDS['genome.1751']], 2)] },
    { id: 'g10-9', grade: '10', topic: WORDS['genome.1752'], title: 'Ecosystems', intro: WORDS['genome.1753'], parts: [
      TERM(WORDS['genome.1754'], 'Population'),
      W(WORDS['genome.1755'], ['temperature', 'light', 'oxygen', 'pH', 'water'], 2),
      W(WORDS['genome.1756'], [WORDS['genome.1757'], WORDS['genome.1758']], 2)] },
    { id: 'g10-10', grade: '10', topic: WORDS['genome.1759'], title: 'Classifying', intro: WORDS['genome.1760'], parts: [
      TERM(WORDS['genome.1761'], WORDS['genome.1762']),
      TERM(WORDS['genome.1763'], 'Arthropoda'),
      W(WORDS['genome.1764'], [WORDS['genome.1765'], WORDS['genome.1766'], WORDS['genome.1767']], 2)] },
    { id: 'g10-11', grade: '10', topic: WORDS['genome.487'], title: 'Fossils', intro: WORDS['genome.1768'], parts: [
      W(WORDS['genome.1769'], [WORDS['genome.1770'], WORDS['genome.1771']], 2),
      TERM(WORDS['genome.1772'], WORDS['genome.1773']),
      W(WORDS['genome.1774'], [WORDS['genome.1775'], WORDS['genome.1776'], WORDS['genome.1777'], WORDS['genome.1778']], 2)] },
    { id: 'g11-1', grade: '11', topic: 'Photosynthesis', title: WORDS['genome.1779'], intro: WORDS['genome.1780'], parts: [
      TERM(WORDS['genome.1781'], 'Oxygen'),
      W(WORDS['genome.1782'], ['temperature', WORDS['genome.1783'], WORDS['genome.1784']], 2),
      W(WORDS['genome.1785'], [WORDS['genome.1786'], WORDS['genome.1787']], 2)] },
    { id: 'g11-2', grade: '11', topic: WORDS['genome.1788'], title: 'Digestion', intro: WORDS['genome.1789'], parts: [
      TERM(WORDS['genome.1790'], 'Lipase'),
      TERM(WORDS['genome.1791'], 'Liver'),
      W(WORDS['genome.1792'], [WORDS['genome.624'], WORDS['genome.1793'], WORDS['genome.1794'], WORDS['genome.1795']], 2)] },
    { id: 'g11-3', grade: '11', topic: 'Respiration', title: WORDS['genome.1796'], intro: WORDS['genome.1797'], parts: [
      TERM(WORDS['genome.1798'], WORDS['genome.1799']),
      W(WORDS['genome.1800'], [WORDS['genome.1801'], WORDS['genome.1802']], 2),
      W(WORDS['genome.1803'], [WORDS['genome.1804'], WORDS['genome.1805']], 2)] },
    { id: 'g11-4', grade: '11', topic: WORDS['genome.1806'], title: 'Surfaces', intro: WORDS['genome.1807'], parts: [
      TERM(WORDS['genome.1808'], 'Tracheae'),
      W(WORDS['genome.1809'], [WORDS['genome.624'], 'thin', 'moist', WORDS['genome.1810']], 3),
      W(WORDS['genome.1811'], [WORDS['genome.1812'], WORDS['genome.1813']], 2)] },
    { id: 'g11-5', grade: '11', topic: 'Excretion', title: WORDS['genome.1814'], intro: WORDS['genome.1815'], parts: [
      TERM(WORDS['genome.1816'], WORDS['genome.1817']),
      W(WORDS['genome.1818'], [WORDS['genome.1819'], WORDS['genome.1820']], 2),
      W(WORDS['genome.1821'], [WORDS['genome.1822'], WORDS['genome.1823'], WORDS['genome.1824'], WORDS['genome.1825']], 3)] },
    { id: 'g11-6', grade: '11', topic: WORDS['genome.669'], title: 'Estimating', intro: WORDS['genome.1826'], parts: [
      W(WORDS['genome.1827'], ['40 × 50 ÷ 8', '= 250'], 2),
      W(WORDS['genome.1828'], [WORDS['genome.1829'], WORDS['genome.1830'], WORDS['genome.1831']], 2),
      TERM(WORDS['genome.1832'], WORDS['genome.1833'])] },
    { id: 'g11-7', grade: '11', topic: 'Micro-organisms', title: 'Disease', intro: WORDS['genome.1834'], parts: [
      TERM(WORDS['genome.1835'], 'Virus'),
      W(WORDS['genome.1836'], [WORDS['genome.1837'], WORDS['genome.1838']], 2),
      W(WORDS['genome.1839'], [WORDS['genome.1840'], WORDS['genome.1841'], WORDS['genome.1842']], 3)] },
    { id: 'g11-8', grade: '11', topic: WORDS['genome.1843'], title: WORDS['genome.1844'], intro: WORDS['genome.1845'], parts: [
      TERM(WORDS['genome.1846'], WORDS['genome.1847']),
      W(WORDS['genome.1848'], [WORDS['genome.657'], WORDS['genome.1849'], WORDS['genome.1850'], 'dispersal'], 2),
      W(WORDS['genome.1851'], [WORDS['genome.1852']], 1)] },
    { id: 'g11-9', grade: '11', topic: WORDS['genome.658'], title: WORDS['genome.1853'], intro: WORDS['genome.1854'], parts: [
      TERM(WORDS['genome.1855'], WORDS['genome.1856']),
      TERM(WORDS['genome.1857'], 'Coelom'),
      W(WORDS['genome.1858'], [WORDS['genome.1859'], WORDS['genome.1860']], 2)] },
    { id: 'g11-10', grade: '11', topic: WORDS['genome.1861'], title: WORDS['genome.1862'], intro: WORDS['genome.1863'], parts: [
      TERM(WORDS['genome.1864'], 'Eutrophication'),
      W(WORDS['genome.1865'], [WORDS['genome.1866'], WORDS['genome.844'], WORDS['genome.1867'], WORDS['genome.1868']], 3),
      W(WORDS['genome.1869'], [WORDS['genome.1870'], WORDS['genome.1871'], WORDS['genome.1872'], WORDS['genome.1873']], 2)] },
    { id: 'n-ner1', topic: WORDS['genome.1874'], title: WORDS['genome.1875'], intro: WORDS['genome.1876'], parts: [
      TERM(WORDS['genome.1877'], WORDS['genome.1878']),
      W(WORDS['genome.1879'], ['receptor', WORDS['genome.338'], WORDS['genome.1880'], WORDS['genome.339'], WORDS['genome.1881']], 5),
      MC(WORDS['genome.1882'], ['cerebrum', 'cerebellum', 'medulla', 'hypothalamus'], 1, WORDS['genome.1883']),
      W(WORDS['genome.1884'], [WORDS['genome.1885'], WORDS['genome.1886'], WORDS['genome.1887'], WORDS['genome.1888']], 4)] },
    { id: 'n-end1', topic: WORDS['genome.1889'], title: WORDS['genome.1890'], intro: WORDS['genome.1891'], parts: [
      TERM(WORDS['genome.1892'], 'Insulin'),
      TERM(WORDS['genome.1893'], 'Pancreas'),
      W(WORDS['genome.1894'], [WORDS['genome.1895'], WORDS['genome.1896'], WORDS['genome.1897']], 3),
      W(WORDS['genome.1898'], [WORDS['genome.1899'], WORDS['genome.1900'], WORDS['genome.1901']], 3)] },
    { id: 'n-rep1', topic: WORDS['genome.1902'], title: WORDS['genome.1903'], intro: WORDS['genome.1904'], parts: [
      TERM(WORDS['genome.1905'], WORDS['genome.1906']),
      MC(WORDS['genome.1907'], ['ovary', WORDS['genome.1908'], 'uterus', 'vagina'], 1, WORDS['genome.1909']),
      W(WORDS['genome.1910'], [WORDS['genome.1911'], WORDS['genome.1912'], WORDS['genome.1913']], 2),
      W(WORDS['genome.1914'], [WORDS['genome.1915'], WORDS['genome.1916'], WORDS['genome.1917'], WORDS['genome.1918'], WORDS['genome.1919']], 3)] },
    { id: 'n-ver1', topic: WORDS['genome.1920'], title: 'Strategies', intro: WORDS['genome.1921'], parts: [
      TERM(WORDS['genome.1922'], WORDS['genome.1923']),
      TERM(WORDS['genome.1924'], 'Vivipary'),
      W(WORDS['genome.1925'], [WORDS['genome.1926'], WORDS['genome.1927'], WORDS['genome.1928']], 3),
      W(WORDS['genome.1929'], [WORDS['genome.1930'], WORDS['genome.1931'], WORDS['genome.1932'], WORDS['genome.1933']], 2)] },
    { id: 'n-pla1', topic: WORDS['genome.781'], title: 'Auxins', intro: WORDS['genome.1934'], parts: [
      TERM(WORDS['genome.1935'], 'Phototropism'),
      W(WORDS['genome.1936'], [WORDS['genome.1937'], WORDS['genome.1938'], WORDS['genome.1939'], WORDS['genome.1940']], 4),
      W(WORDS['genome.1941'], [WORDS['genome.1942'], WORDS['genome.1943']], 2),
      MC(WORDS['genome.1944'], ['gibberellin', 'insulin', WORDS['genome.1945'], 'adrenaline'], 0, 'Gibberellins.')] },
    { id: 'n-hev1', topic: WORDS['genome.690'], title: WORDS['genome.1946'], intro: WORDS['genome.1947'], parts: [
      W(WORDS['genome.1948'], [WORDS['genome.1949'], WORDS['genome.1950'], WORDS['genome.1951'], WORDS['genome.1952'], WORDS['genome.1953']], 3),
      W(WORDS['genome.1954'], [WORDS['genome.1955'], WORDS['genome.1956']], 2),
      TERM(WORDS['genome.1957'], WORDS['genome.1958']),
      W(WORDS['genome.1959'], [WORDS['genome.1960'], WORDS['genome.1961'], WORDS['genome.1962']], 2)] },
    { id: 'n-dna1', topic: WORDS['genome.1963'], title: WORDS['genome.1964'], intro: WORDS['genome.1965'], parts: [
      TERM(WORDS['genome.1966'], 'Transcription'),
      W(WORDS['genome.1967'], [WORDS['genome.1968'], WORDS['genome.1969']].slice(0, 1).concat([WORDS['genome.1970']]), 2),
      W(WORDS['genome.1971'], ['3', WORDS['genome.1972']], 2),
      MC(WORDS['genome.1973'], ['mRNA', 'tRNA', 'rRNA', 'DNA'], 1, WORDS['genome.1974']),
      W(WORDS['genome.1975'], [WORDS['genome.1976'], WORDS['genome.1977']], 2),
      W(WORDS['genome.1978'], [WORDS['genome.1979'], WORDS['genome.1980'], WORDS['genome.1981'], WORDS['genome.1982']], 3)] },
    { id: 'n-dna2', topic: WORDS['genome.1963'], title: WORDS['genome.1983'], intro: WORDS['genome.1984'], parts: [
      TERM(WORDS['genome.1985'], WORDS['genome.1986']),
      MC(WORDS['genome.1987'], [WORDS['genome.1988'], WORDS['genome.1989'], WORDS['genome.1990'], WORDS['genome.1991']], 2, WORDS['genome.1992']),
      W(WORDS['genome.1993'], [WORDS['genome.1994'], WORDS['genome.1995']], 2),
      W(WORDS['genome.1996'], [WORDS['genome.1997'], WORDS['genome.1998']], 2),
      W(WORDS['genome.1999'], [WORDS['genome.2000'], WORDS['genome.2001'], WORDS['genome.2002']], 2)] },
    { id: 'n-mei1', topic: 'Meiosis', title: WORDS['genome.2003'], intro: WORDS['genome.2004'], parts: [
      MC(WORDS['genome.1108'], ['23', '46', '22', '92'], 0, WORDS['genome.1109']),
      TERM(WORDS['genome.2005'], 'Prophase I'),
      W(WORDS['genome.2006'], [WORDS['genome.2007'], WORDS['genome.2008']], 2),
      W(WORDS['genome.2009'], [WORDS['genome.2010'], WORDS['genome.2011']], 2),
      W(WORDS['genome.2012'], [WORDS['genome.2013'], WORDS['genome.2014'], WORDS['genome.2015']], 3),
      MC(WORDS['genome.2016'], ['45', '46', '47', '48'], 2, WORDS['genome.2017'])] },
    { id: 'n-gen1', topic: WORDS['genome.2018'], title: WORDS['genome.2019'], intro: WORDS['genome.2020'], parts: [
      W(WORDS['genome.2021'], ['Hh'], 1),
      W(WORDS['genome.2022'], [WORDS['genome.2023'], WORDS['genome.2024'], '25% (1 in 4) horned'], 3),
      W(WORDS['genome.2025'], [WORDS['genome.2026'], WORDS['genome.2027'], WORDS['genome.2028']], 3),
      W(WORDS['genome.2029'], [WORDS['genome.2030'], WORDS['genome.2031'], WORDS['genome.2032']], 3)] },
    { id: 'n-gen2', topic: WORDS['genome.2018'], title: WORDS['genome.2033'], intro: WORDS['genome.2034'], parts: [
      TERM(WORDS['genome.2035'], 'Codominance'),
      W(WORDS['genome.2036'], ['A', 'B', 'AB', 'O'], 2),
      W(WORDS['genome.2037'], ['25% (1 in 4 / 0.25)'], 1),
      W(WORDS['genome.2038'], ['ii'], 1),
      W(WORDS['genome.2039'], [WORDS['genome.2040'], WORDS['genome.2041']], 2)] },
    { id: 'n-gen3', topic: WORDS['genome.2018'], title: WORDS['genome.2042'], intro: WORDS['genome.2043'], parts: [
      W(WORDS['genome.2044'], [WORDS['genome.2045'], WORDS['genome.2046'], WORDS['genome.2047']], 3),
      W(WORDS['genome.2048'], [WORDS['genome.2049'], WORDS['genome.2050'], '25% (1 in 4 / 0.25) of the children'], 3),
      W(WORDS['genome.2051'], [WORDS['genome.2052'], WORDS['genome.2053']], 2)] },
    { id: 'n-gen4', topic: WORDS['genome.2018'], title: WORDS['genome.2054'], intro: WORDS['genome.2055'], parts: [
      W(WORDS['genome.2056'], ['Recessive', WORDS['genome.2057']], 2),
      W(WORDS['genome.2058'], [WORDS['genome.2059'], WORDS['genome.2060']], 2),
      W(WORDS['genome.2061'], ['aa'], 1),
      W(WORDS['genome.2062'], [WORDS['genome.2063']], 1)] },
    { id: 'n-evo1', topic: WORDS['genome.1120'], title: WORDS['genome.2064'], intro: WORDS['genome.2065'], parts: [
      W(WORDS['genome.2066'], [WORDS['genome.2067'], WORDS['genome.2068'], WORDS['genome.2069'], WORDS['genome.2070'], WORDS['genome.2071']], 5),
      TERM(WORDS['genome.2072'], 'Mutation'),
      W(WORDS['genome.2073'], [WORDS['genome.2074'], WORDS['genome.2075']], 2)] },
    { id: 'n-evo2', topic: WORDS['genome.1120'], title: WORDS['genome.2076'], intro: WORDS['genome.2077'], parts: [
      W(WORDS['genome.2078'], [WORDS['genome.2079'], WORDS['genome.2080']], 2),
      W(WORDS['genome.2081'], [WORDS['genome.2082'], WORDS['genome.2083'], WORDS['genome.2084'], WORDS['genome.2085']], 4),
      MC(WORDS['genome.2086'], [WORDS['genome.2087'], WORDS['genome.2088'], WORDS['genome.2089'], WORDS['genome.2090']], 1, WORDS['genome.2091']),
      W(WORDS['genome.2092'], [WORDS['genome.2093'], WORDS['genome.2094'], WORDS['genome.2095']], 2)] },
    { id: 'n-dna3', topic: WORDS['genome.1963'], title: WORDS['genome.2096'], intro: WORDS['genome.2097'], parts: [
      W(WORDS['genome.2098'], ['Man A', WORDS['genome.2099']], 2),
      W(WORDS['genome.2100'], [WORDS['genome.2101'], WORDS['genome.2102']], 2),
      W(WORDS['genome.2103'], [WORDS['genome.2104']], 1)] },
    { id: 'n-skills1', topic: WORDS['genome.2105'], title: WORDS['genome.2106'], intro: WORDS['genome.2107'], parts: [
      W(WORDS['genome.2108'], ['28 ÷ 40 × 100', '70%'], 2),
      TERM(WORDS['genome.2109'], 'Discontinuous'),
      W(WORDS['genome.2110'], [WORDS['genome.2111']], 1),
      W(WORDS['genome.2112'], [WORDS['genome.2113'], WORDS['genome.2114']], 1)] },
    { id: 'n-gen5', topic: WORDS['genome.2018'], title: WORDS['genome.2115'], intro: WORDS['genome.2116'], parts: [
      W(WORDS['genome.2117'], ['C', 'c'], 2),
      W(WORDS['genome.2118'], [WORDS['genome.2119'], WORDS['genome.2120']], 2),
      W(WORDS['genome.2121'], ['3 : 1'], 1),
      MC(WORDS['genome.2122'], ['1/4', '1/2', '2/3', '3/4'], 2, WORDS['genome.2123'])] },
    { id: 'n-mei2', topic: 'Meiosis', title: WORDS['genome.2124'], intro: WORDS['genome.2004'], parts: [
      TERM(WORDS['genome.2125'], '23'),
      W(WORDS['genome.2126'], [WORDS['genome.2127'], WORDS['genome.2128'], WORDS['genome.2129'], WORDS['genome.2130']], 2),
      W(WORDS['genome.2131'], [WORDS['genome.2132'], WORDS['genome.2133'], WORDS['genome.2134']], 3),
      MC(WORDS['genome.2135'], ['prophase I', WORDS['genome.2136'], WORDS['genome.2137'], WORDS['genome.2138']], 0, WORDS['genome.2139'])] },
    { id: 'n-gen6', topic: WORDS['genome.2018'], title: WORDS['genome.2140'], intro: WORDS['genome.2141'], parts: [
      TERM(WORDS['genome.2142'], WORDS['genome.2143']),
      W(WORDS['genome.2144'], [WORDS['genome.2145'], WORDS['genome.2146']], 2),
      W(WORDS['genome.2147'], [WORDS['genome.2148'], WORDS['genome.2149'], WORDS['genome.2150']], 3),
      MC(WORDS['genome.2151'], [WORDS['genome.1006'], WORDS['genome.1007'], 'heterozygous', 'haploid'], 2, WORDS['genome.2152'])] },
    { id: 'n-evo3', topic: WORDS['genome.1120'], title: WORDS['genome.2153'], intro: WORDS['genome.2154'], parts: [
      W(WORDS['genome.2155'], ['Fossils', WORDS['genome.2156'], WORDS['genome.2157'], WORDS['genome.2158']], 2),
      W(WORDS['genome.2159'], [WORDS['genome.2160'], WORDS['genome.2161']], 1),
      W(WORDS['genome.2162'], [WORDS['genome.2163'], WORDS['genome.2164']], 2),
      MC(WORDS['genome.2165'], [WORDS['genome.2166'], WORDS['genome.2167'], WORDS['genome.2168'], WORDS['genome.2169']], 1, WORDS['genome.2170'])] },
    { id: 'n-dna4', topic: WORDS['genome.1963'], title: WORDS['genome.2171'], intro: WORDS['genome.2172'], parts: [
      TERM(WORDS['genome.2173'], WORDS['genome.2174']),
      TERM(WORDS['genome.2175'], 'Ligase'),
      W(WORDS['genome.2176'], [WORDS['genome.2177'], WORDS['genome.2178'], WORDS['genome.2179'], WORDS['genome.2180']], 2),
      W(WORDS['genome.2181'], [WORDS['genome.2182'], WORDS['genome.2183'], WORDS['genome.2184']], 1)] },
    { id: 'n-mei3', topic: 'Meiosis', title: WORDS['genome.2185'], intro: WORDS['genome.2186'], parts: [
      TERM(WORDS['genome.2187'], 'Non-disjunction'),
      W(WORDS['genome.2188'], [WORDS['genome.2189'], WORDS['genome.2190'], WORDS['genome.2191']], 3),
      MC(WORDS['genome.2192'], [WORDS['genome.2193'], WORDS['genome.2194'], WORDS['genome.2195'], WORDS['genome.2196']], 0, WORDS['genome.2197'])] },
    { id: 'n-dna5', topic: WORDS['genome.1963'], title: WORDS['genome.2198'], intro: WORDS['genome.2199'], parts: [
      W(WORDS['genome.2200'], [WORDS['genome.2201'], WORDS['genome.2202'], WORDS['genome.2203']], 2),
      TERM(WORDS['genome.2204'], 'Ribosome'),
      MC(WORDS['genome.2205'], ['anticodon', 'gene', 'exon', 'allele'], 0, WORDS['genome.2206']),
      W(WORDS['genome.2207'], [WORDS['genome.2208'], WORDS['genome.2209']], 2)] },
    { id: 'n-gen7', topic: WORDS['genome.2018'], title: WORDS['genome.2210'], intro: WORDS['genome.2211'], parts: [
      W(WORDS['genome.2212'], ['RY', 'Ry', 'rY', 'ry'], 4),
      TERM(WORDS['genome.2213'], '9 : 3 : 3 : 1'),
      MC(WORDS['genome.2214'], ['1/16', '3/16', '1/4', '9/16'], 0, WORDS['genome.2215'])] },
    { id: 'n-gen8', topic: WORDS['genome.2018'], title: WORDS['genome.2216'], intro: WORDS['genome.2217'], parts: [
      W(WORDS['genome.2218'], [WORDS['genome.2219'], WORDS['genome.2220']], 2),
      W(WORDS['genome.2221'], [WORDS['genome.2222'], WORDS['genome.2223']], 2),
      MC(WORDS['genome.2224'], ['codominance', 'epistasis', 'linkage', 'mutation'], 0, WORDS['genome.2225'])] },
    { id: 'n-evo4', topic: WORDS['genome.1120'], title: WORDS['genome.2226'], intro: WORDS['genome.2227'], parts: [
      TERM(WORDS['genome.2228'], WORDS['genome.2229']),
      W(WORDS['genome.2230'], [WORDS['genome.2231'], WORDS['genome.2232'], WORDS['genome.2233']], 3),
      MC(WORDS['genome.2234'], [WORDS['genome.2235'], WORDS['genome.1213'], WORDS['genome.2236'], WORDS['genome.1214']], 0, WORDS['genome.2237'])] },
    { id: 'n-evo5', topic: WORDS['genome.1120'], title: WORDS['genome.2238'], intro: WORDS['genome.2239'], parts: [
      TERM(WORDS['genome.2240'], WORDS['genome.1120']),
      W(WORDS['genome.2241'], [WORDS['genome.2242'], WORDS['genome.2243']], 2),
      W(WORDS['genome.2244'], [WORDS['genome.2245'], WORDS['genome.2246']], 1)] },
    { id: 'n-mei4', topic: 'Meiosis', title: WORDS['genome.2247'], intro: WORDS['genome.2248'], parts: [
      TERM(WORDS['genome.2249'], '2'),
      W(WORDS['genome.2250'], [WORDS['genome.2251'], WORDS['genome.2252']], 2),
      MC(WORDS['genome.2253'], ['4', '2', '1', '8'], 0, WORDS['genome.2254'])] },
    { id: 'n-gen9', topic: WORDS['genome.2018'], title: WORDS['genome.2255'], intro: WORDS['genome.2256'], parts: [
      W(WORDS['genome.2257'], [WORDS['genome.2258'], WORDS['genome.2259']], 2),
      W(WORDS['genome.2260'], ['1/2 (50%)'], 1),
      MC(WORDS['genome.2261'], [WORDS['genome.2262'], WORDS['genome.2263'], WORDS['genome.2264'], WORDS['genome.2265']], 0, WORDS['genome.2266'])] },
    { id: 'n-skills2', topic: WORDS['genome.2105'], title: WORDS['genome.2267'], intro: WORDS['genome.2268'], parts: [
      W(WORDS['genome.2269'], [WORDS['genome.2270'], WORDS['genome.2271']], 2),
      W(WORDS['genome.2272'], [WORDS['genome.2273'], WORDS['genome.2274'], 'pH', WORDS['genome.2275']], 2),
      W(WORDS['genome.2276'], [WORDS['genome.2277'], WORDS['genome.2278']], 1)] },
  ];
  // move the right answer off position A in a repeatable way, so it cannot be guessed (screen, print and marking agree)
  let mc = 0; for (const q of window.GL_NSC) for (const p of q.parts) if (p.t === 'mc') { const right = p.o[p.a], rest = p.o.filter(x => x !== right); p.a = (mc++ * 3 + 1) % p.o.length; rest.splice(p.a, 0, right); p.o = rest; }
})();
