window.SYNTAXA_COURSES = [
 {
  "code": "cpp",
  "name": "C++",
  "lessons": [
   {
    "id": "cpp-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. CPP dilinde bunu std::cout / cout ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    cout << \"Hello world!\" << endl;\n    return 0;\n}",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "cout\\s*<<\\s*\"Hello\\ world!"
    ]
   },
   {
    "id": "cpp-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    cout << \"Hello!\" << endl;\n    cout << \"Start coding now.\" << endl;\n    return 0;\n}",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "cout\\s*<<\\s*\"Hello!",
     "cout\\s*<<\\s*\"Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "cpp-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"Ada\";\n    cout << \"Hello, \" << name << \"!\" << endl;\n    return 0;\n}",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "cout\\s*<<\\s*\"Hello,\\ "
    ]
   },
   {
    "id": "cpp-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int a = 7;\n    int b = 5;\n    cout << a << \" + \" << b << \" = \" << a + b << endl;\n    return 0;\n}",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "cpp-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Bu dilde tek satırlık yorum // ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // This line does not run\n    cout << \"Comments are ignored.\" << endl;\n    return 0;\n}",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "//",
     "cout\\s*<<\\s*\"Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "csharp",
  "name": "C#",
  "lessons": [
   {
    "id": "csharp-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. C# dilinde bunu Console.WriteLine() ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine(\"Hello world!\");\n    }\n}",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "Console\\.WriteLine\\s*\\(\\s*\"Hello\\ world!"
    ]
   },
   {
    "id": "csharp-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine(\"Hello!\");\n        Console.WriteLine(\"Start coding now.\");\n    }\n}",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "Console\\.WriteLine\\s*\\(\\s*\"Hello!",
     "Console\\.WriteLine\\s*\\(\\s*\"Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "csharp-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "using System;\n\nclass Program {\n    static void Main() {\n        string name = \"Ada\";\n        Console.WriteLine(\"Hello, \" + name + \"!\");\n    }\n}",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "Console\\.WriteLine\\s*\\(\\s*\"Hello,\\ "
    ]
   },
   {
    "id": "csharp-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "using System;\n\nclass Program {\n    static void Main() {\n        int a = 7;\n        int b = 5;\n        Console.WriteLine(a + \" + \" + b + \" = \" + (a + b));\n    }\n}",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "csharp-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Bu dilde tek satırlık yorum // ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "using System;\n\nclass Program {\n    static void Main() {\n        // This line does not run\n        Console.WriteLine(\"Comments are ignored.\");\n    }\n}",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "//",
     "Console\\.WriteLine\\s*\\(\\s*\"Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "python",
  "name": "Python",
  "lessons": [
   {
    "id": "python-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. PYTHON dilinde bunu print() ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "print(\"Hello world!\")",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "print\\s*\\(\\s*[\"\\']Hello\\ world!"
    ]
   },
   {
    "id": "python-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "print(\"Hello!\")\nprint(\"Start coding now.\")",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "print\\s*\\(\\s*[\"\\']Hello!",
     "print\\s*\\(\\s*[\"\\']Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "python-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "name = \"Ada\"\nprint(\"Hello, \" + name + \"!\")",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "print\\s*\\(\\s*[\"\\']Hello,\\ "
    ]
   },
   {
    "id": "python-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "a = 7\nb = 5\nprint(a, \"+\", b, \"=\", a + b)",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "python-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Python'da yorum # ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "# This line does not run\nprint(\"Comments are ignored.\")",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "#",
     "print\\s*\\(\\s*[\"\\']Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "javascript",
  "name": "JavaScript",
  "lessons": [
   {
    "id": "javascript-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. JAVASCRIPT dilinde bunu console.log() ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "console.log(\"Hello world!\");",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "console\\.log\\s*\\(\\s*[\"\\']Hello\\ world!"
    ]
   },
   {
    "id": "javascript-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "console.log(\"Hello!\");\nconsole.log(\"Start coding now.\");",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "console\\.log\\s*\\(\\s*[\"\\']Hello!",
     "console\\.log\\s*\\(\\s*[\"\\']Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "javascript-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "const name = \"Ada\";\nconsole.log(\"Hello, \" + name + \"!\");",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "console\\.log\\s*\\(\\s*[\"\\']Hello,\\ "
    ]
   },
   {
    "id": "javascript-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "const a = 7;\nconst b = 5;\nconsole.log(a + \" + \" + b + \" = \" + (a + b));",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "javascript-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Bu dilde tek satırlık yorum // ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "// This line does not run\nconsole.log(\"Comments are ignored.\");",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "//",
     "console\\.log\\s*\\(\\s*[\"\\']Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "java",
  "name": "Java",
  "lessons": [
   {
    "id": "java-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. JAVA dilinde bunu System.out.println() ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello world!\");\n    }\n}",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "System\\.out\\.println\\s*\\(\\s*\"Hello\\ world!"
    ]
   },
   {
    "id": "java-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello!\");\n        System.out.println(\"Start coding now.\");\n    }\n}",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "System\\.out\\.println\\s*\\(\\s*\"Hello!",
     "System\\.out\\.println\\s*\\(\\s*\"Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "java-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "public class Main {\n    public static void main(String[] args) {\n        String name = \"Ada\";\n        System.out.println(\"Hello, \" + name + \"!\");\n    }\n}",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "System\\.out\\.println\\s*\\(\\s*\"Hello,\\ "
    ]
   },
   {
    "id": "java-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "public class Main {\n    public static void main(String[] args) {\n        int a = 7;\n        int b = 5;\n        System.out.println(a + \" + \" + b + \" = \" + (a + b));\n    }\n}",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "java-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Bu dilde tek satırlık yorum // ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "public class Main {\n    public static void main(String[] args) {\n        // This line does not run\n        System.out.println(\"Comments are ignored.\");\n    }\n}",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "//",
     "System\\.out\\.println\\s*\\(\\s*\"Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "php",
  "name": "PHP",
  "lessons": [
   {
    "id": "php-001",
    "title": "Ekrana yazdırma",
    "theory": "Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. PHP dilinde bunu echo ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
    "hint": "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Hello world!",
    "codeSnippet": "<?php\necho \"Hello world!\\n\";",
    "expectedOutput": "Hello world!",
    "solutionPatterns": [
     "echo\\s+[\"\\']Hello\\ world!"
    ]
   },
   {
    "id": "php-002",
    "title": "İki satır yazdırma",
    "theory": "Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
    "hint": "Komutu iki kez yaz: önce Hello!, sonra Start coding now.",
    "codeSnippet": "<?php\necho \"Hello!\\n\";\necho \"Start coding now.\\n\";",
    "expectedOutput": "Hello!\nStart coding now.",
    "solutionPatterns": [
     "echo\\s+[\"\\']Hello!",
     "echo\\s+[\"\\']Start\\ coding\\ now\\."
    ]
   },
   {
    "id": "php-003",
    "title": "Değişken kullanma",
    "theory": "Değişken, bir değeri saklayan ve ona isim veren kutudur. PHP'de değişken adları $ ile başlar. Metinleri nokta (.) ile birleştirirsin.",
    "hint": "name adlı bir değişkene Ada değerini ver, sonra Hello, name! yazdır.",
    "codeSnippet": "<?php\n$name = \"Ada\";\necho \"Hello, \" . $name . \"!\\n\";",
    "expectedOutput": "Hello, Ada!",
    "solutionPatterns": [
     "[\"\\']Ada[\"\\']",
     "echo\\s+[\"\\']Hello,\\ "
    ]
   },
   {
    "id": "php-004",
    "title": "Sayıları toplama",
    "theory": "Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
    "hint": "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",
    "codeSnippet": "<?php\n$a = 7;\n$b = 5;\necho \"$a + $b = \" . ($a + $b) . \"\\n\";",
    "expectedOutput": "7 + 5 = 12",
    "solutionPatterns": [
     "\\b7\\b",
     "\\b5\\b",
     "\\+"
    ]
   },
   {
    "id": "php-005",
    "title": "Yorum satırı",
    "theory": "Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. Bu dilde tek satırlık yorum // ile başlar. Yorum yazdığın satır çıktıyı etkilemez.",
    "hint": "Bir yorum satırı yaz, altına Comments are ignored. mesajını yazdıran komutu ekle.",
    "codeSnippet": "<?php\n// This line does not run\necho \"Comments are ignored.\\n\";",
    "expectedOutput": "Comments are ignored.",
    "solutionPatterns": [
     "//",
     "echo\\s+[\"\\']Comments\\ are\\ ignored\\."
    ]
   }
  ]
 },
 {
  "code": "html",
  "name": "HTML",
  "lessons": [
   {
    "id": "html-001",
    "title": "İlk HTML belgesi",
    "theory": "HTML, web sayfalarının iskeletini oluşturan işaretleme dilidir. Bir sayfa etiketlerle yazılır: açılış etiketi <p> ve kapanış etiketi </p> içindeki metni sarar. Her belge <!DOCTYPE html> ile başlar, tüm içerik <html> etiketinin içindedir.",
    "hint": "Önce <!DOCTYPE html>, sonra <html> ile <body> etiketlerini aç; metni <p> içine yaz ve hepsini kapat.",
    "codeSnippet": "<!DOCTYPE html>\n<html>\n<body>\n<p>Hello world</p>\n</body>\n</html>",
    "expectedOutput": "Sayfada \"Hello world\" yazan bir paragraf görünür.",
    "solutionPatterns": [
     "(?i)<!DOCTYPE\\s+html>",
     "<html>.*</html>",
     "<p>\\s*Hello world\\s*</p>"
    ]
   },
   {
    "id": "html-002",
    "title": "head ve body bölümleri",
    "theory": "Bir HTML belgesi iki ana bölüme ayrılır: <head> sayfa hakkındaki bilgileri, <body> ise ekranda görünen içeriği taşır. Sayfa başlığı <title> etiketiyle head içine yazılır ve tarayıcı sekmesinde görünür.",
    "hint": "<head> içine <title>, <body> içine bir <p> koy.",
    "codeSnippet": "<!DOCTYPE html>\n<html>\n<head>\n<title>My First Page</title>\n</head>\n<body>\n<p>Welcome!</p>\n</body>\n</html>",
    "expectedOutput": "Sekme başlığı \"My First Page\" olur ve sayfada \"Welcome!\" yazar.",
    "solutionPatterns": [
     "<head>.*<title>\\s*My First Page\\s*</title>.*</head>",
     "<body>.*<p>\\s*Welcome!\\s*</p>.*</body>"
    ]
   },
   {
    "id": "html-003",
    "title": "Paragraf etiketi",
    "theory": "Paragraf <p> etiketiyle yazılır. Tarayıcı her paragrafın öncesine ve sonrasına boşluk bırakır, böylece metinler birbirinden ayrılır. Kaç paragraf istersen o kadar <p> kullanabilirsin.",
    "hint": "İki ayrı <p> etiketi yaz; her birini kapat.",
    "codeSnippet": "<!DOCTYPE html>\n<html>\n<head>\n<title>Paragraphs</title>\n</head>\n<body>\n<p>The weather is nice today.</p>\n<p>I will go for a walk.</p>\n</body>\n</html>",
    "expectedOutput": "Sayfada alt alta iki ayrı paragraf görünür.",
    "solutionPatterns": [
     "<p>\\s*The weather is nice today\\.\\s*</p>",
     "<p>\\s*I will go for a walk\\.\\s*</p>"
    ]
   },
   {
    "id": "html-004",
    "title": "Başlık etiketi h1",
    "theory": "<h1> sayfanın en büyük ve en önemli başlığıdır. Genellikle sayfada bir tane kullanılır ve konunun adını söyler. Başlığın altına paragraflar eklenir.",
    "hint": "<body> içine önce <h1>, sonra <p> yaz.",
    "codeSnippet": "<!DOCTYPE html>\n<html>\n<head>\n<title>Cat</title>\n</head>\n<body>\n<h1>Cats</h1>\n<p>Cats are pets.</p>\n</body>\n</html>",
    "expectedOutput": "Sayfada büyük bir \"Cats\" başlığı ve altında bir paragraf görünür.",
    "solutionPatterns": [
     "<h1>\\s*Cats\\s*</h1>",
     "<p>\\s*Cats are pets\\.\\s*</p>",
     "<body>.*<h1>"
    ]
   },
   {
    "id": "html-005",
    "title": "Yorum satırları",
    "theory": "Yorum, tarayıcıda görünmeyen ama kodu okuyana not bırakan metindir. <!-- ile başlar, --> ile biter. Kodu açıklamak veya bir satırı geçici olarak devre dışı bırakmak için kullanılır.",
    "hint": "<!-- ... --> içine bir not yaz, yorumdan sonra bir <p> ekle.",
    "codeSnippet": "<!DOCTYPE html>\n<html>\n<head>\n<title>Comment</title>\n</head>\n<body>\n<!-- This line is hidden -->\n<p>This line is visible.</p>\n</body>\n</html>",
    "expectedOutput": "Sayfada yalnızca \"This line is visible.\" yazar, yorum görünmez.",
    "solutionPatterns": [
     "<!--.*?-->",
     "<p>\\s*This line is visible\\.\\s*</p>"
    ]
   }
  ]
 },
 {
  "code": "css",
  "name": "CSS",
  "lessons": [
   {
    "id": "css-001",
    "title": "İlk CSS kuralı",
    "theory": "CSS, HTML öğelerine görünüm kazandıran dildir. Bir kural seçici ve süslü parantez içindeki bildirimlerden oluşur. HTML: <h1>Hello</h1>",
    "hint": "h1 seçicisini yaz, süslü parantez aç ve color özelliğine red değerini ver.",
    "codeSnippet": "h1 {\n  color: red;\n}",
    "expectedOutput": "Sayfadaki h1 başlığı kırmızı renkte görünür.",
    "solutionPatterns": [
     "h1\\s*\\{",
     "color\\s*:\\s*(red|#f00\\b|#ff0000)"
    ]
   },
   {
    "id": "css-002",
    "title": "Özellik ve değer",
    "theory": "Her bildirim 'özellik: değer;' biçimindedir ve noktalı virgülle biter. Özellik neyi değiştireceğini, değer nasıl değiştireceğini söyler. HTML: <p>Hello world</p>",
    "hint": "p kuralının içine font-size özelliğini 20px değeriyle yaz.",
    "codeSnippet": "p {\n  font-size: 20px;\n}",
    "expectedOutput": "Paragraf yazısı 20 piksel boyutunda görünür.",
    "solutionPatterns": [
     "p\\s*\\{",
     "font-size\\s*:\\s*20px\\s*;"
    ]
   },
   {
    "id": "css-003",
    "title": "Birden çok bildirim",
    "theory": "Bir kuralın içine istediğin kadar bildirim ekleyebilirsin. Her biri kendi satırında ve noktalı virgülle bitmelidir. HTML: <h2>Announcement</h2>",
    "hint": "h2 kuralına hem color hem background-color bildirimi ekle.",
    "codeSnippet": "h2 {\n  color: white;\n  background-color: teal;\n}",
    "expectedOutput": "h2 başlığı teal zemin üzerinde beyaz yazıyla görünür.",
    "solutionPatterns": [
     "h2\\s*\\{",
     "\\scolor\\s*:\\s*white",
     "background-color\\s*:\\s*teal"
    ]
   },
   {
    "id": "css-004",
    "title": "Yorum satırları",
    "theory": "Yorumlar /* ile başlar, */ ile biter. Tarayıcı yorumları yok sayar; kodu açıklamak için kullanılır. HTML: <p>Note</p>",
    "hint": "Kuralın üstüne /* ... */ biçiminde bir yorum yaz.",
    "codeSnippet": "/* Note paragraph */\np {\n  color: gray;\n}",
    "expectedOutput": "Note paragraph gri renkte görünür; yorum ekranda görünmez.",
    "solutionPatterns": [
     "/\\*.*?\\*/",
     "p\\s*\\{",
     "color\\s*:\\s*gray"
    ]
   },
   {
    "id": "css-005",
    "title": "Birden çok seçici",
    "theory": "Aynı bildirimleri birden fazla öğeye vermek için seçicileri virgülle ayır. Böylece kodu tekrar etmezsin. HTML: <h1>Title</h1><h2>Subtitle</h2>",
    "hint": "h1 ve h2 seçicilerini virgülle ayırıp tek kuralda yaz.",
    "codeSnippet": "h1, h2 {\n  color: navy;\n}",
    "expectedOutput": "h1 ve h2 başlıklarının ikisi de lacivert renkte görünür.",
    "solutionPatterns": [
     "h1\\s*,\\s*h2\\s*\\{",
     "color\\s*:\\s*navy"
    ]
   }
  ]
 }
];
