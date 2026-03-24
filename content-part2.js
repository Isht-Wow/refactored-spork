injectContent(`<h3 id="section-2-3">2.3 Implementation</h3>
<ul>
<li>To implement cryptography into a system. You gotta fit this into your mind <strong>the server NEVER knows, what content is put in by the user. It doesn't have any sensitive raw data, no decryption keys, no encryption keys, no plaintext.</strong></li>
</ul>
<h4 id="section-2-3-1">2.3.1 Basic System with Encryption</h4>
<ul>
<li>
<p><strong id="section-2-3-1-1">2.3.1.1 Client Side Validation</strong></p>
<ul>
<li>
<p><strong>Solution 1</strong>: The user will enter a password.</p>
</li>
<li>
<p><strong>Problem 1</strong>: The password isn't cryptographically secure, so any attacker can just guess random common passwords like 123456, admin, password.</p>
</li>
<li>
<p><strong>Solution 2</strong>: You use a secure hash like KDF2 and Argon2, to hash the password. Now, most people name this hashed password a <strong>master key</strong>. This master key encrypts other smaller keys, that's why it is also called <strong>Key Encrypting Key (KEK)</strong>.<br>
Now, we can use a constant value such as "auth" or "password" or any other string to compute a hash at registration of the user, and then compare it (get original hash by fetching from server) to verify with the user entered password at login. Now this hashed hardcoded string is known as an <strong>authentication key (authKey)</strong>.
Example: <eq><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>masterKey</mtext><mo>=</mo><mtext>Argon2</mtext><mo stretchy="false">(</mo><mtext>ConstantValue</mtext><mo separator="true">,</mo><mtext>password</mtext><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\text{masterKey} = \text{Argon2}(\text{ConstantValue}, \text{password})</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord text"><span class="mord">masterKey</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord text"><span class="mord">Argon2</span></span><span class="mopen">(</span><span class="mord text"><span class="mord">ConstantValue</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">password</span></span><span class="mclose">)</span></span></span></span></eq></p>
</li>
<li>
<p><strong>Problem 2</strong>: Attackers are very dedicated dudes, and they will find patterns if you keep the same password. You can't force the users to change the password frequently since it will ruin user experience (UX).</p>
</li>
<li>
<p><strong>Solution 3</strong>: To add some diversity, we add another random string known as a <strong>salt</strong> (I don't know why it's called that), which is usually 96 bits (more than enough).Then to make it very very hard to access, they add <strong>iterations</strong>, to repeat the hashing function so it's nearly impossible to find patterns with.<br>
Functions like KDF2 and Argon2 are designed as (ignore this if you don't know maths):
</p><section><eqn><span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>hash</mtext><mo stretchy="false">(</mo><mtext>salt</mtext><mo separator="true">,</mo><mtext>password</mtext><mo separator="true">,</mo><mtext>content</mtext><mo separator="true">,</mo><mtext>iterations</mtext><mo stretchy="false">)</mo><mo>=</mo><mtext>hash</mtext><mo fence="false" stretchy="true" minsize="1.8em" maxsize="1.8em">(</mo><mtext>salt</mtext><mo separator="true">,</mo><mtext>&nbsp;hash</mtext><mo stretchy="false">(</mo><mtext>salt</mtext><mo separator="true">,</mo><mtext>password</mtext><mo separator="true">,</mo><mtext>iterations</mtext><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><mo separator="true">,</mo><mtext>&nbsp;</mtext><mn>1</mn><mo fence="false" stretchy="true" minsize="1.8em" maxsize="1.8em">)</mo></mrow><annotation encoding="application/x-tex">\text{hash}(\text{salt}, \text{password}, \text{content}, \text{iterations}) = \text{hash}\Big(\text{salt}, \ \text{hash}(\text{salt}, \text{password}, \text{iterations}-1), \ 1 \Big)</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord text"><span class="mord">hash</span></span><span class="mopen">(</span><span class="mord text"><span class="mord">salt</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">password</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">content</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">iterations</span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.8em;vertical-align:-0.65em;"></span><span class="mord text"><span class="mord">hash</span></span><span class="mord"><span class="delimsizing size2">(</span></span><span class="mord text"><span class="mord">salt</span></span><span class="mpunct">,</span><span class="mspace">&nbsp;</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">hash</span></span><span class="mopen">(</span><span class="mord text"><span class="mord">salt</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">password</span></span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord text"><span class="mord">iterations</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:1.8em;vertical-align:-0.65em;"></span><span class="mord">1</span><span class="mclose">)</span><span class="mpunct">,</span><span class="mspace">&nbsp;</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">1</span><span class="mord"><span class="delimsizing size2">)</span></span></span></span></span></span></eqn></section><p></p>
</li>
<li>
<p><strong>Problem 3</strong>: Same salt should <strong>never</strong> be used with the same key, or it can cause severe security issues. Make sure to change salt and compute new authKey from client side send it in a single package (Usually JSON)and use atomic write to avoid partial changes. All changes should be applied together. Even if there is a small mistake in this, and the server suddenly goes down, then the data <strong>WILL NEVER BE RETREIVABLE</strong>.</p>
</li>
<li>
<p><strong>Reminders</strong>:</p>
<ul>
<li>In such systems, where ther server doesn't know anything, authentication is just for user satisfaction and experience. Even if you don't do anything in auth, and allow anyone to login with any username and password, they will see all the notes of the user, but it all will be a garbled mess.</li>
<li>Also, the salt, key, and other sensitive stuff should be in arrays of bytes, rather than immutable forms such as String. In memory safe languages with Garbage Collectors (GCs), Strings aren't cleared from the pool or heap.</li>
<li>Salts, Encryption Keys and other cryptographic stuff must be genearted using cryptographically safe Random Number Generators (RNGs) and <strong>NOT with Pseudo Random Number Generators (PRNGs)</strong></li>
<li>Don't encrypt salts and nonces with anything. They must be in plaintext, on the server.</li>
</ul>
</li>
</ul>
</li>
<li>
<p><strong id="section-2-3-1-2">2.3.1.2 Content Encryption</strong>:</p>
<ul>
<li>
<p>Your content might be a message with JSON format:</p>
</li>
<li>
<pre><code class="language-json">{
  "content":"Hello World",
  "userid":"1234567",
  "timestamp":"12:00AM_1/1/1991",
  "isUrgent":"true",
  "messageID":"124567"
}

</code></pre>
</li>
<li>
<p>Whatever it may be, <strong>don't encrypt the identifiers</strong>, since they don't carry sensitive information, and parsing them will be a hard job for the server side, and it may cause unfindable bugs.</p>
</li>
<li>
<p>When using encryption keys for variables or content: After encrypting the content with the variableKey, then encrypt the variableKey using the masterKey (KEK).</p>
</li>
<li>
<p>As we had the problem of pattern-finding with hashing, it is with encryption too. <strong>Nonce</strong> (Naming scheme doesn't make sense) is used to add diversity in encrypting and decrypting. It's basically salt but for encrypting. <strong>Don't</strong> repeat same nonce with same key. It's a severe flaw, <em>after decrypting the ciphertext, generate a new nonce everytime.</em></p>
</li>
<li>
<pre><code class="language-python">password = userInput()
masterSalt = generateSalt()
iterations = 1000000
masterKey = hash(password, salt, iterations)
# Master Key stuff has been done.
# Let's skip authentication.
# The content has been encrypted.

content = "Hello World"
nonce = generateNonce()
salt = generateSalt()
key = generateKey()
ciphertext = encrypt(content, nonce, key)

# Encrypt Key using MasterKey
safeKey = encrypt(content, masternonce, key)
# Now somehow remove key from memory
key = 0

</code></pre>
</li>
</ul>
</li>
<li>
<p><strong id="section-2-3-1-3">2.3.1.3 Payload Delivery</strong></p>
<ul>
<li>The plaintext data will <strong>ONLY</strong> stay on the client. Only Encrypted data will do to the server through an API.</li>
<li>Encrypt each variable safely, with it's indivisual key and salt for additional safety, this can be done via classes. If anything gets compromised, it will be limited to one variable or file.</li>
<li>
<pre><code class="language-java">class EncryptedVariable{
  private final byte[] salt;
  private final byte[] nonce; // final keyword makes it immutable
  private final byte[] encryptedKey;
  private final byte[] content; // Arrays of bytes of encrypted content

  EncryptedVariable(byte[] salt, byte[] key, String content){
    this.content = convertToByte(content);
    this.salt = salt;
    this.encryptedKey = key;
  }
  byte[] getNonce(){
    return nonce;
  }
  byte[] getSalt(){
    return salt; //To access salt from outside
  }
  byte[] getKey(){
    return encryptedKey;
  }
  byte[] getContent(){
    return content;
  }
}
</code></pre>
</li>
<li>This class can be converted into JSON format in this way:</li>
<li>
<pre><code class="language-json">{
  "content": {
    "salt":["121", "26"],
    "content":"eyhjdrtygh",
    "encryptedKey":"dtryujhnbvcfty",
    "nonce":["123", "46"]
  },
  "isUrgent": {
    "salt":["120", "96"]
    "content":"eyhjdrtygh",
    "encryptedKey":"dtryujhnbvcfty"
    "nonce":["12", "41"]
  },
  "userid":"plaintext"
}
</code></pre>
</li>
<li>This encrypted data, can be sent to the server's API endpoint and stored in the database safely. Even if the database is leaked, the attackers will not be able to recover anything meaningful.</li>
</ul>
</li>
<li>
<p><strong id="section-2-3-1-4">2.3.1.4 Backend and Database Handling</strong></p>
</li>
<li>
<p>After the payload reaches the server side, it can stored in a database, to be accessed in ways such as <em>sorting data per user ID or groupID</em>. You can open an API endpoint and allow for clients to fetch data by sending a request in JSON format like:</p>
</li>
<li>
<pre><code class="language-json">{
  "userID":"plaintext",
  "messageID":"plaintext",
  "sortCriteria":"",
  "sortSequence":""
}
</code></pre>
</li>
<li>
<p>The server will ensure limits of fetch calls, userID, messageID and return the payload stored in a database to the sessionIDs of the user. The database can be a SQL, Redis, or MongoDB Database.</p>
</li>
<li>
<p><strong id="section-2-3-1-5">2.3.1.5 Accessing the Content</strong></p>
<ul>
<li>Client Side gets the payload. Decrypts the indivisual keys, and then decrypts the rest using the derived keys.</li>
<li>
<pre><code class="language-java">Payload payload = receivePayload(userID, messageID, sortCriteria, sortSequence);
// This is payload object. Basically a encrypted container
decryptPayload(){
  EncryptedVariable messageKey = decrypt(Payload.getEncryptedKey(), masterKey, nonce);
  // Decrypt rest with messsage key...

  // This is message object. It stores all information message in a decrypted format
  Message message = new Message(content, userID, messageID);
}

</code></pre>
</li>
</ul>
</li>
</ul>
<h4 id="section-2-3-2">2.3.2 Add-ons to the System</h4>
<ul>
<li><strong id="section-2-3-2-1">2.3.2.1 Authentication</strong>
<ul>
<li>In authentication, authKey can be encrypted to reduce unwanted compute.</li>
<li>authKey can be changed, though not reccomended since it adds no security benefit, and risks the user from being locked out of accounts.</li>
</ul>
</li>
<li><strong id="section-2-3-2-2">2.3.2.2 Encryption</strong>:
<ul>
<li>You can add asymmetric encryption, especially in P2P chatting apps.</li>
<li>You can try AES-CBC without verification, but I won't reccomend it for beginners. You can try 128 bit salts, nonces, and even 512 bit masterkeys, with 10 million iterations.</li>
</ul>
</li>
<li><strong id="section-2-3-2-3">2.3.2.3 Payload Delivery</strong>:
<ul>
<li>You can encrypt the entire JSON payload on top of everything. Extra Security. Do you need it? No, because of HTTPS having TLS. Can you try on HTTP? Yes.</li>
</ul>
</li>
</ul>`);
